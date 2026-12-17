/* Shared JS for the static practicals site.
   - Handles repository title sync when configured
   - Adds copy-to-clipboard for code blocks with visual feedback
   - Highlights active nav links, smooth scroll, and back-to-top button
*/

/* ========== Configuration & helpers ========== */

const repoOwner = document.querySelector('meta[name="repo-owner"]')?.content || '';
const repoName = document.querySelector('meta[name="repo-name"]')?.content || '';

function setSiteTitle(title) {
  document.title = title;
  const titleEl = document.getElementById('site-title');
  if (titleEl) titleEl.textContent = title;
}

/* ========== Get repo name from GitHub API (only when repo-name meta is set) ========== */
async function resolveRepoName() {
  if (!repoOwner || !repoName) {
    return;
  }

  const api = `https://api.github.com/repos/${encodeURIComponent(repoOwner)}/${encodeURIComponent(repoName)}`;
  try {
    const resp = await fetch(api, { cache: 'no-store' });
    if (!resp.ok) throw new Error('network');
    const json = await resp.json();
    const name = json.name || `${repoOwner}/${repoName}`;
    setSiteTitle(name);
  } catch (e) {
    const inferred = inferFromLocation() || repoName;
    if (inferred) setSiteTitle(inferred);
  }
}

function inferFromLocation() {
  try {
    const segs = location.pathname.split('/').filter(Boolean);
    if (segs.length >= 1) return segs[segs.length - 1];
  } catch (e) { /* ignore */ }
  return null;
}

/* ========== Copy to clipboard ========== */

async function copyCodeToClipboard(codeEl) {
  if (!codeEl) return false;
  const text = codeEl.innerText;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      // fall back
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  } catch (e) {
    document.body.removeChild(ta);
    return false;
  }
}

function initCopyButtons() {
  const buttons = document.querySelectorAll('.copy-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyTarget;
      const codeEl = document.getElementById(targetId);
      if (!codeEl) return;

      const originalHTML = btn.innerHTML;
      btn.textContent = 'Copying…';
      btn.disabled = true;

      const ok = await copyCodeToClipboard(codeEl);
      if (ok) {
        btn.classList.add('success');
        btn.textContent = 'Copied ✓';
      } else {
        btn.textContent = 'Copy Failed';
      }

      setTimeout(() => {
        btn.classList.remove('success');
        btn.innerHTML = originalHTML;
        btn.disabled = false;
      }, 1500);
    });
  });
}

/* ========== Navigation & UI helpers ========== */

function initActiveNav() {
  const currentUrl = new URL(window.location.href);
  const currentPath = currentUrl.pathname.replace(/\/index\.html$/, '/');
  const currentSegs = currentPath.split('/').filter(Boolean);
  const currentDir = currentSegs.length >= 2 || (currentSegs.length === 1 && !currentPath.endsWith('.html'))
    ? currentSegs[currentSegs.length - (currentPath.endsWith('.html') ? 2 : 1)]
    : '';

  document.querySelectorAll('.nav a').forEach(link => {
    try {
      const href = link.getAttribute('href') || '';
      if (href.startsWith('#')) return;
      const linkUrl = new URL(href, window.location.href);
      const linkPath = linkUrl.pathname.replace(/\/index\.html$/, '/');
      if (linkPath === currentPath) {
        link.classList.add('active');
        return;
      }
      // Highlight subject hub link when viewing a subpage inside that subject directory
      const linkSegs = linkPath.split('/').filter(Boolean);
      if (linkSegs.length >= 1 && !linkPath.endsWith('.html')) {
        const linkDir = linkSegs[linkSegs.length - 1];
        if (currentDir && linkDir === currentDir && !linkUrl.hash) {
          link.classList.add('active');
        }
      }
    } catch (e) { /* ignore */ }
  });
}

function initSmoothLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        if (history.replaceState) {
          history.replaceState(null, '', href);
        }
      }
    });
  });
}

function initBackToTop() {
  if (document.body.scrollHeight < window.innerHeight * 1.4) return;
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>';
  document.body.appendChild(btn);

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const toggle = () => {
    btn.classList.toggle('visible', window.scrollY > 320);
  };
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
}

function initYearFilter() {
  const tabs = document.querySelectorAll('.year-tab');
  const sections = document.querySelectorAll('.year-section');
  if (!tabs.length || !sections.length) return;

  const applyFilter = (targetYear) => {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.yearFilter === targetYear));
    sections.forEach(sec => {
      const show = targetYear === 'all' || sec.dataset.year === targetYear;
      sec.classList.toggle('hidden', !show);
    });
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      applyFilter(tab.dataset.yearFilter);
    });
  });

  document.querySelectorAll('a[href="#msc-year-1"], a[href="#msc-year-2"], a[href="#msc-year-2-it"]').forEach(link => {
    link.addEventListener('click', () => {
      applyFilter('all');
    });
  });
}

/* ========== Per-Program Run Guide Modal (VS Code & Jupyter Notebook) ========== */

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function makeStepsHTML(steps) {
  return `<ol class="run-steps">${steps.map((step, i) => `
    <li class="run-step">
      <span class="run-step-num">${i + 1}</span>
      <div class="run-step-content">${step}</div>
    </li>`).join('')}</ol>`;
}

function makeCmdBox(cmd) {
  if (!cmd) return '';
  return `
    <div class="run-cmd-box">
      <pre><code>${escapeHTML(cmd)}</code></pre>
      <button type="button" class="run-cmd-copy" data-cmd="${escapeHTML(cmd)}">Copy</button>
    </div>`;
}

function buildRunGuideData(title, codeText) {
  const pathLower = window.location.pathname.toLowerCase();
  const safeTitle = escapeHTML(title);

  // 1. DIP (OpenCV / NumPy / Matplotlib)
  if (codeText.includes('import cv2') || pathLower.includes('dip-practical')) {
    const deps = ['opencv-python'];
    if (codeText.includes('numpy') || codeText.includes('np.')) deps.push('numpy');
    if (codeText.includes('matplotlib') || codeText.includes('plt.')) deps.push('matplotlib');
    const pipCmd = `pip install ${deps.join(' ')}`;

    const imgMatch = codeText.match(/cv2\.imread\(\s*['"]([^'"]+)['"]/);
    const rawPath = imgMatch ? imgMatch[1].replace(/\\\\/g, '\\') : 'd:\\images\\cameraman.tif';
    const imgFile = rawPath.split(/[\\/]/).pop();

    const fileMatch = title.match(/(Ass_[\w]+\.py)/i);
    const pyFile = fileMatch ? fileMatch[1] : 'dip_program.py';
    const usesImshow = codeText.includes('cv2.imshow');

    const vscodeHtml = makeStepsHTML([
      `Open <strong>VS Code</strong>, create a new file named <code>${escapeHTML(pyFile)}</code>, click <strong>Copy</strong> on the code card, and paste the code.`,
      `Open the VS Code Terminal (<code>Ctrl + \`</code>) and install required libraries once:${makeCmdBox(pipCmd)}`,
      `Make sure sample image <code>${escapeHTML(imgFile)}</code> exists at <code>${escapeHTML(rawPath)}</code> (or change the path inside <code>cv2.imread(...)</code> to your local image).`,
      `Click the <strong>▶ Run Python File</strong> button (top-right) or run in terminal:${makeCmdBox(`python ${pyFile}`)}`
    ]) + (usesImshow
      ? `<div class="run-tip"><strong>OpenCV Window Tip:</strong> Click on any popped-up image window and press any key on your keyboard (<code>cv2.waitKey(0)</code>) to close all windows cleanly.</div>`
      : `<div class="run-tip"><strong>Plot Tip:</strong> The output figures will appear in a Matplotlib window. Close the figure window to finish execution.</div>`);

    const jupyterExtra = usesImshow
      ? `On local Windows Jupyter, <code>cv2.imshow()</code> opens a popup window behind your browser — click it in the taskbar and press any key to exit cleanly (do not click <code>X</code>). For inline display inside Jupyter/Colab, replace <code>cv2.imshow(...)</code> with:<br>${makeCmdBox(`%matplotlib inline\nimport matplotlib.pyplot as plt\nplt.imshow(cv2.cvtColor(image, cv2.COLOR_BGR2RGB))\nplt.axis("off"); plt.show()`)}`
      : '';

    const jupyterHtml = makeStepsHTML([
      `Launch <strong>Jupyter Notebook</strong> (<code>jupyter notebook</code>) and create a new <strong>Python 3</strong> notebook (<code>.ipynb</code>).`,
      `In the first cell, install packages into the active Jupyter kernel if not already installed and press <code>Shift + Enter</code>:${makeCmdBox(`%pip install ${deps.join(' ')}`)}`,
      `${usesImshow ? 'Paste the program into the next cell' : 'Add <code>%matplotlib inline</code> on line 1 so charts render directly inside the notebook, then paste the program'} and verify <code>${escapeHTML(rawPath)}</code> points to your image.`,
      `Press <code>Shift + Enter</code> to run the cell.${usesImshow ? '' : ' All output plots appear directly below the cell.'}`
    ]) + (usesImshow ? `<div class="run-tip"><strong>Jupyter OpenCV Tip:</strong> ${jupyterExtra}</div>` : `<div class="run-tip"><strong>Inline Plots:</strong> Adding <code>%matplotlib inline</code> at the top of the cell displays all Matplotlib subplots directly inside your notebook.</div>`);

    return { badge: 'Python • OpenCV (DIP)', vscodeHtml, jupyterHtml };
  }

  // 2. NP / Computer Networks (Socket Programming)
  if (codeText.includes('import socket') || pathLower.includes('cn-practical')) {
    const isServer = /server/i.test(title) || codeText.includes('.bind(');
    const isChat = codeText.includes('broadcast_message') || /chat/i.test(title);
    const isFile = codeText.includes('write_and_send_file') || codeText.includes('receive_file');
    const portMatch = codeText.match(/65432|9999/);
    const port = portMatch ? portMatch[0] : '9999';
    const pyFile = isServer ? 'server.py' : 'client.py';

    const vscodeSteps = isServer
      ? [
          `Open a folder in <strong>VS Code</strong> and create <code>server.py</code> (keep <code>client.py</code> from this assignment in the same folder).`,
          `Paste the server code into <code>server.py</code>. No extra packages are needed — <code>socket</code> and <code>threading</code> are built into Python.`,
          `Open <strong>Terminal 1</strong> in VS Code (<code>Ctrl + \`</code>) and start the server <strong>first</strong>:${makeCmdBox(`python ${pyFile}`)}`,
          `Keep Terminal 1 running (listening on port <code>${port}</code>), then open <strong>Terminal 2</strong> (click <code>+</code> in VS Code Terminal) and run <code>python client.py</code>.${isChat ? ' Open a third terminal with <code>python client.py</code> to chat between clients.' : ''}`
        ]
      : [
          `Open the same folder in <strong>VS Code</strong>, create <code>client.py</code>, and paste this client code.`,
          `<strong>First</strong>, make sure <code>server.py</code> for this assignment is already running in <strong>Terminal 1</strong> (listening on port <code>${port}</code>).`,
          `Open <strong>Terminal 2</strong> (click <code>+</code> in VS Code Terminal) and run:${makeCmdBox(`python ${pyFile}`)}`,
          `${isChat ? 'Open another terminal running <code>python client.py</code>, then type messages and press Enter to see live chat across clients.' : isFile ? 'Check the current folder — <code>received_myFile.txt</code> will be saved automatically with the transferred content.' : 'Check both Terminal 1 (Server) and Terminal 2 (Client) for the output.'}`
        ];

    const vscodeTip = isServer
      ? `<strong>Tip:</strong> Infinite servers (<code>while True:</code>) stay active until you press <code>Ctrl + C</code> in Terminal 1. Stop the previous server before starting another assignment on port <code>${port}</code>.`
      : `<strong>Two-PC Lab Note:</strong> On the same computer, use <code>localhost</code> / <code>127.0.0.1</code>. Across two PCs on the same Wi-Fi/LAN, replace <code>localhost</code> in <code>client.py</code> with the server machine's IPv4 address.`;

    const jupyterSteps = isServer
      ? [
          `Open <strong>Jupyter Notebook</strong> and create <strong>Notebook 1</strong> (<code>server.ipynb</code>) for the server.`,
          `Paste the server code into a cell and press <code>Shift + Enter</code>. The cell status shows <code>[*]</code> while listening on port <code>${port}</code>.`,
          `<strong>Do NOT run client code in the same notebook!</strong> Open a <strong>second separate notebook</strong> (<code>client.ipynb</code>, which gets its own Python kernel) to run the client while Notebook 1 keeps listening.`,
          `When done, click the <strong>Stop / Interrupt Kernel (■)</strong> button in Notebook 1 (or restart its kernel) so port <code>${port}</code> is released.`
        ]
      : [
          `Start the server first in a <strong>separate</strong> Jupyter notebook (<code>server.ipynb</code>) or inside Jupyter's Terminal (<code>New → Terminal → python server.py</code>).`,
          `Create a new notebook (<code>client.ipynb</code>), paste this client code into a cell, and press <code>Shift + Enter</code>.`,
          `${isChat ? 'Open a second client notebook tab to simulate two users; type your message into the inline input box that appears under the cell.' : isFile ? 'The file <code>received_myFile.txt</code> will appear in the same Jupyter directory as your notebook.' : 'The server response prints directly below the notebook cell.'}`
        ];

    const jupyterTip = `<strong>Why Two Kernels?</strong> A single Jupyter notebook can only execute one cell at a time. Since the server waits/loops for connections, Server and Client must run in <strong>two separate notebooks</strong> (or run <code>server.py</code> inside <code>Jupyter Terminal</code>).`;

    return {
      badge: `Python • ${isServer ? 'Socket Server' : 'Socket Client'} (Port ${port})`,
      vscodeHtml: makeStepsHTML(vscodeSteps) + `<div class="run-tip">${vscodeTip}</div>`,
      jupyterHtml: makeStepsHTML(jupyterSteps) + `<div class="run-tip">${jupyterTip}</div>`
    };
  }

  // 3. C++ (MSc 2nd Year IT - Design & Analysis of Algorithms)
  if (codeText.includes('#include') || pathLower.includes('msc-it-practical')) {
    const fileMatch = title.match(/(P\d+[A-Z]?_[\w]+\.cpp)/i);
    const cppFile = fileMatch ? fileMatch[1] : 'program.cpp';
    const exeBase = cppFile.replace(/\.cpp$/i, '');
    const usesCin = codeText.includes('cin >>');

    const vscodeHtml = makeStepsHTML([
      `Install the <strong>C/C++</strong> extension in VS Code and make sure a C++ compiler (<code>g++</code> via MinGW-w64 on Windows, or GCC/Clang on Linux/macOS) is on your PATH.`,
      `Create a new file named <code>${escapeHTML(cppFile)}</code>, click <strong>Copy</strong> on the code card, and paste the C++ code.`,
      `Open the VS Code Terminal (<code>Ctrl + \`</code>) and compile &amp; run:${makeCmdBox(`g++ ${cppFile} -o ${exeBase} && ./${exeBase}`)}`,
      `${usesCin ? 'Enter your inputs directly in the VS Code <strong>Terminal</strong> when prompted.' : 'View the printed output directly in the VS Code Terminal.'}`
    ]) + `<div class="run-tip"><strong>Windows CMD Tip:</strong> If using Command Prompt instead of PowerShell/Git Bash, run <code>g++ ${escapeHTML(cppFile)} -o ${escapeHTML(exeBase)}.exe &amp;&amp; ${escapeHTML(exeBase)}.exe</code>.</div>`;

    const jupyterHtml = makeStepsHTML([
      `Standard Jupyter runs Python by default. To run C++ cells directly inside Jupyter, install the <strong>xeus-cling</strong> C++ kernel (via Conda: <code>conda install -c conda-forge xeus-cling</code>) and choose a <strong>C++17</strong> notebook.`,
      `Alternatively (without installing a C++ kernel), open <strong>Jupyter Terminal</strong> (<code>New → Terminal</code>), save the code as <code>${escapeHTML(cppFile)}</code>, and compile &amp; run:${makeCmdBox(`g++ ${cppFile} -o ${exeBase} && ./${exeBase}`)}`,
      `On Linux/macOS/WSL Jupyter notebooks, you can also compile &amp; run inside a <code>%%bash</code> cell (with piped sample input for <code>cin</code>).`
    ]) + `<div class="run-tip"><strong>Recommendation:</strong> For interactive C++ programs using <code>cin &gt;&gt;</code>, compiling in <strong>VS Code Terminal</strong> or <strong>Jupyter Terminal</strong> gives the smoothest input experience.</div>`;

    return { badge: 'C++ • DAA / Algorithms', vscodeHtml, jupyterHtml };
  }

  // 4. Java / Spring Boot (CCT)
  if (pathLower.includes('cct-practical') || title.toLowerCase().includes('.java')) {
    return {
      badge: 'Java • Spring Boot',
      vscodeHtml: makeStepsHTML([
        `Install the <strong>Extension Pack for Java</strong> and <strong>Spring Boot Extension Pack</strong> in VS Code.`,
        `Generate a Spring Boot project via <a href="https://start.spring.io" target="_blank" rel="noopener" style="color:#60a5fa;">start.spring.io</a> (Dependency: <code>Spring Web</code>), open the folder in VS Code, and split each class section into its matching <code>.java</code> file under <code>src/main/java/com/example/...</code>.`,
        `Run the main <code>@SpringBootApplication</code> file via the <strong>Run</strong> button in VS Code or run:${makeCmdBox('mvn spring-boot:run')}`,
        `Test the endpoint in your browser or terminal (e.g., <code>http://localhost:8080/hello</code> or <code>/students</code>).`
      ]) + `<div class="run-tip"><strong>Note:</strong> Java 17+ and Maven must be installed on your system.</div>`,
      jupyterHtml: makeStepsHTML([
        `Standard Jupyter uses Python by default. To execute Java snippets in Jupyter, install the <strong>IJava</strong> kernel (requires JDK 11+).`,
        `Plain model classes (like <code>Student.java</code>) can be tested directly in an IJava cell.`,
        `For full <strong>Spring Boot web servers</strong> (<code>@SpringBootApplication</code>), open <strong>Jupyter Terminal</strong> (<code>New → Terminal</code>) inside your Spring project folder and run:${makeCmdBox('mvn spring-boot:run')}`
      ]) + `<div class="run-tip"><strong>Recommendation:</strong> Use <strong>VS Code</strong> (or IntelliJ/STS) for multi-file Spring Boot projects so Maven resolves dependencies automatically.</div>`
    };
  }

  // 4. Angular (TypeScript / HTML)
  if (pathLower.includes('angular-practical') || codeText.includes('@Component') || codeText.includes('ng-app')) {
    return {
      badge: 'Angular / TypeScript',
      vscodeHtml: makeStepsHTML([
        `Install <strong>Node.js (LTS)</strong> and Angular CLI globally if not installed:${makeCmdBox('npm install -g @angular/cli')}`,
        `Create or open your Angular workspace in <strong>VS Code</strong>:${makeCmdBox('ng new practical-app')}`,
        `Paste the TypeScript code into <code>src/app/app.component.ts</code> and the HTML template into <code>src/app/app.component.html</code>.`,
        `Start the dev server in VS Code Terminal and open <code>http://localhost:4200</code>:${makeCmdBox('ng serve --open')}`
      ]) + `<div class="run-tip"><strong>AngularJS Note:</strong> Programs using AngularJS 1.x (<code>ng-app</code>/<code>ng-controller</code>) can also be saved as a single <code>index.html</code> and opened with VS Code <strong>Live Server</strong>.</div>`,
      jupyterHtml: makeStepsHTML([
        `Angular applications run on <strong>Node.js + Browser</strong> rather than a Python kernel.`,
        `If you are working inside JupyterLab / Jupyter Notebook, click <strong>New → Terminal</strong> to open a shell in your workspace.`,
        `Create/update your Angular project files and start the server from Jupyter Terminal:${makeCmdBox('ng serve')}`,
        `Open <code>http://localhost:4200</code> in a new browser tab to inspect the live app.`
      ]) + `<div class="run-tip"><strong>Recommendation:</strong> Use <strong>VS Code</strong> with the <em>Angular Language Service</em> extension for syntax checking and live reload.</div>`
    };
  }

  // 5. DWDM (Weka ARFF datasets)
  if (pathLower.includes('dwdm') || codeText.includes('@relation')) {
    const relMatch = codeText.match(/@relation\s+([^\s\r\n]+)/i);
    const arffFile = `${(relMatch ? relMatch[1] : 'dataset').toLowerCase()}.arff`;
    return {
      badge: 'Weka Dataset (.arff)',
      vscodeHtml: makeStepsHTML([
        `In <strong>VS Code</strong>, create a new file named <code>${escapeHTML(arffFile)}</code> and paste the copied ARFF contents.`,
        `Save the file (<code>Ctrl + S</code>), then open the <strong>Weka GUI Chooser → Explorer</strong>.`,
        `Click <strong>Open file…</strong>, select <code>${escapeHTML(arffFile)}</code>, and run preprocessing, <strong>Apriori</strong> (Associate), <strong>J48 / NaiveBayes</strong> (Classify), or <strong>SimpleKMeans</strong> (Cluster).`
      ]) + `<div class="run-tip"><strong>ARFF Syntax Tip:</strong> Make sure there are no trailing spaces or missing commas in <code>@data</code> rows when loading into Weka.</div>`,
      jupyterHtml: makeStepsHTML([
        `Save the copied content as <code>${escapeHTML(arffFile)}</code> in the same directory as your Jupyter Notebook.`,
        `Install <code>scipy</code> and <code>pandas</code> into the active Jupyter kernel if needed:${makeCmdBox('%pip install scipy pandas scikit-learn')}`,
        `Load and inspect the <code>.arff</code> dataset directly inside a Python cell:${makeCmdBox(`from scipy.io import arff\nimport pandas as pd\n\ndata, meta = arff.loadarff("${arffFile}")\ndf = pd.DataFrame(data)\ndf.head()`)}`
      ]) + `<div class="run-tip"><strong>Tip:</strong> For Weka-specific outputs (J48 tree / Apriori rules), load the saved <code>.arff</code> file directly in Weka Explorer.</div>`
    };
  }

  // 6. Web Analytics (Step-by-step Guides)
  if (pathLower.includes('web-analytics')) {
    return {
      badge: 'Web Analytics Workflow',
      vscodeHtml: makeStepsHTML([
        `Copy these steps or open your tracking/HTML project in <strong>VS Code</strong>.`,
        `Follow each numbered step in your browser (Meta Graph API Explorer or Google Analytics 4 Demo Account).`,
        `If testing GA4 tracking tags locally, paste your <code>gtag.js</code> snippet into an HTML file and preview using VS Code <strong>Live Server</strong>.`
      ]) + `<div class="run-tip"><strong>Note:</strong> Analytics dashboards (GA4 / Meta Graph Explorer) run in your web browser using live API credentials.</div>`,
      jupyterHtml: makeStepsHTML([
        `Once you obtain an API access token or export a CSV/JSON report from Google Analytics / Meta Graph API, open a <strong>Jupyter Notebook</strong>.`,
        `Use Python (<code>requests</code> / <code>pandas</code>) in a cell to fetch or analyze the exported traffic data:${makeCmdBox(`import pandas as pd\ndf = pd.read_csv("analytics_export.csv")\ndf.describe()`)}`
      ]) + `<div class="run-tip"><strong>Tip:</strong> Keep API tokens private—never hardcode access tokens into public repositories.</div>`
    };
  }

  // 7. Standard / Interactive Python (AI & general Python)
  const pyFile = title.toLowerCase().endsWith('.py') ? title.trim() : 'program.py';
  const usesInput = codeText.includes('input(');

  const vscodeHtml = makeStepsHTML([
    `Open <strong>VS Code</strong>, create a file named <code>${escapeHTML(pyFile)}</code>, click <strong>Copy</strong> on the code card, and paste the code.`,
    `Make sure the official <strong>Python</strong> extension is installed in VS Code.`,
    `Click <strong>▶ Run Python File</strong> (top-right) or open VS Code Terminal (<code>Ctrl + \`</code>) and run:${makeCmdBox(`python ${pyFile}`)}`,
    `${usesInput ? 'Type your inputs directly into the VS Code <strong>Terminal</strong> when prompted (e.g., <code>hello</code> or <code>bye</code> to exit).' : 'View the algorithm output directly in the VS Code Terminal.'}`
  ]) + `<div class="run-tip"><strong>Dependencies:</strong> Uses Python built-in libraries only—no <code>pip install</code> required.${usesInput ? ' Always run in the <strong>Terminal</strong> tab rather than the read-only Output tab so keyboard input works.' : ''}</div>`;

  const jupyterHtml = makeStepsHTML([
    `Launch <strong>Jupyter Notebook</strong> (<code>jupyter notebook</code>) and open a new <strong>Python 3</strong> notebook (<code>.ipynb</code>).`,
    `Click <strong>Copy</strong> on the code card and paste the Python code into a notebook cell.`,
    `Press <code>Shift + Enter</code> (or click <strong>▶ Run</strong>) to execute the cell.`,
    `${usesInput ? 'An interactive text input box will appear right below the cell for each <code>input()</code> prompt—type your reply and press Enter.' : 'The printed output will appear immediately below the code cell.'}`
  ]) + (usesInput
    ? `<div class="run-tip"><strong>Jupyter Input Tip:</strong> If a cell stays busy with <code>[*]</code>, check below the cell for an active <code>input()</code> text box waiting for your entry.</div>`
    : `<div class="run-tip"><strong>Tip:</strong> All functions stay in memory after running the cell, so you can test new inputs (e.g., different graphs or start nodes) in the next cell!</div>`);

  return { badge: 'Python 3', vscodeHtml, jupyterHtml };
}

function initRunGuides() {
  const cards = document.querySelectorAll('.code-card');
  if (!cards.length) return;

  // Build reusable modal once
  const backdrop = document.createElement('div');
  backdrop.className = 'run-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-labelledby', 'run-modal-title');
  backdrop.innerHTML = `
    <div class="run-modal">
      <div class="run-modal-header">
        <div class="run-modal-title-wrap">
          <span class="badge run-modal-badge" id="run-modal-badge">Python 3</span>
          <h3 class="run-modal-title" id="run-modal-title">How to Run</h3>
        </div>
        <button type="button" class="run-modal-close" id="run-modal-close" aria-label="Close guide">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <div class="run-modal-tabs" role="tablist">
        <button type="button" class="run-tab-btn active" data-run-tab="vscode">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>
          VS Code
        </button>
        <button type="button" class="run-tab-btn" data-run-tab="jupyter">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
          Jupyter Notebook
        </button>
      </div>
      <div class="run-modal-body">
        <div class="run-panel active" id="run-panel-vscode"></div>
        <div class="run-panel" id="run-panel-jupyter"></div>
      </div>
    </div>`;
  document.body.appendChild(backdrop);

  const modalBadge = document.getElementById('run-modal-badge');
  const modalTitle = document.getElementById('run-modal-title');
  const closeBtn = document.getElementById('run-modal-close');
  const tabBtns = backdrop.querySelectorAll('.run-tab-btn');
  const panelVscode = document.getElementById('run-panel-vscode');
  const panelJupyter = document.getElementById('run-panel-jupyter');

  const switchTab = (tabName) => {
    tabBtns.forEach(b => b.classList.toggle('active', b.dataset.runTab === tabName));
    panelVscode.classList.toggle('active', tabName === 'vscode');
    panelJupyter.classList.toggle('active', tabName === 'jupyter');
  };

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.runTab));
  });

  const closeModal = () => {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) closeModal();
  });

  // Delegate command copy clicks inside modal
  backdrop.addEventListener('click', async (e) => {
    const cmdBtn = e.target.closest('.run-cmd-copy');
    if (!cmdBtn) return;
    const cmd = cmdBtn.dataset.cmd || '';
    const tempEl = { innerText: cmd };
    const ok = await copyCodeToClipboard(tempEl);
    const orig = cmdBtn.textContent;
    cmdBtn.textContent = ok ? 'Copied ✓' : 'Failed';
    setTimeout(() => { cmdBtn.textContent = orig; }, 1400);
  });

  // Inject "How to Run" button into every .code-card header
  cards.forEach(card => {
    const header = card.querySelector('.code-header');
    const copyBtn = card.querySelector('.copy-btn');
    const titleEl = card.querySelector('.program-title');
    const codeEl = card.querySelector('pre code');
    if (!header || !copyBtn) return;

    const runBtn = document.createElement('button');
    runBtn.type = 'button';
    runBtn.className = 'run-guide-btn';
    runBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg> How to Run';

    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'code-actions';
    copyBtn.parentNode.insertBefore(actionsWrap, copyBtn);
    actionsWrap.appendChild(runBtn);
    actionsWrap.appendChild(copyBtn);

    runBtn.addEventListener('click', () => {
      const title = titleEl ? titleEl.textContent.trim() : 'Program';
      const codeText = codeEl ? codeEl.innerText : '';
      const guide = buildRunGuideData(title, codeText);

      modalBadge.textContent = guide.badge;
      modalTitle.textContent = title;
      panelVscode.innerHTML = guide.vscodeHtml;
      panelJupyter.innerHTML = guide.jupyterHtml;
      switchTab('vscode');

      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
}

/* ========== Init on DOMContentLoaded ========== */
document.addEventListener('DOMContentLoaded', () => {
  resolveRepoName();
  initCopyButtons();
  initRunGuides();
  initActiveNav();
  initSmoothLinks();
  initBackToTop();
  initYearFilter();
});
