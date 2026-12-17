// Practical 11(B): Depth First Traversal (DFT - All Components)
#include <iostream>
#include <vector>
#include <stack>
using namespace std;

void DFS(vector<vector<int>> &arr, int s, vector<bool> &vis) {
    stack<int> q;
    q.push(s);
    vis[s] = true;
    int i;
    while (!q.empty()) {
        i = q.top();
        cout << q.top() << " ";
        q.pop();
        for (size_t j = 0; j < arr.size(); j++) {
            if (arr[i][j] == 1 && !vis[j]) {
                q.push(j);
                vis[j] = true;
            }
        }
    }
}

int main() {
    int v;
    cout << "Enter no of vertices" << endl;
    cin >> v;
    vector<vector<int>> arr(v, vector<int>(v, 0));

    int edge;
    cout << "Enter no of edges you want to insert" << endl;
    cin >> edge;
    /* Sample disconnected graph input (v = 10, edge = 9):
       0 4 | 1 2 | 1 3 | 1 4 | 2 3 | 6 7 | 6 8 | 6 9 | 7 8
    */
    for (int i = 0; i < edge; i++) {
        int a, b;
        cin >> a >> b;
        arr[a][b] = 1;
        arr[b][a] = 1;
    }

    cout << "DFT Traversal: ";
    vector<bool> vis(arr.size(), false);
    for (size_t i = 0; i < arr.size(); i++) {
        if (!vis[i]) {
            DFS(arr, i, vis);
        }
    }
    cout << endl;
    return 0;
}
