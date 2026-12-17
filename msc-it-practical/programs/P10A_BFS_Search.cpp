// Practical 10(A): Breadth First Search (BFS)
#include <iostream>
#include <vector>
#include <queue>
using namespace std;

void addEdge(int x, int y, vector<vector<int>> &adj) {
    adj[x][y] = 1;
    adj[y][x] = 1;
}

void bfs(int start, vector<bool> &visited, vector<vector<int>> &adj) {
    queue<int> q;
    q.push(start);
    visited[start] = true;
    int vis;
    while (!q.empty()) {
        vis = q.front();
        cout << vis << " ";
        q.pop();
        for (size_t i = 0; i < adj[vis].size(); i++) {
            if (adj[vis][i] == 1 && !visited[i]) {
                q.push(i);
                visited[i] = true;
            }
        }
    }
    cout << endl;
}

int main() {
    int v;
    cout << "Enter no of vertices : " << endl;
    cin >> v;
    vector<vector<int>> adj(v, vector<int>(v, 0));

    int e;
    cout << "Enter no of edges in the graph: " << endl;
    cin >> e;
    int a, b;
    for (int i = 0; i < e; i++) {
        cin >> a >> b;
        addEdge(a, b, adj);
    }

    cout << "Printing adj matrix: " << endl;
    for (size_t i = 0; i < adj.size(); i++) {
        for (size_t j = 0; j < adj[i].size(); j++) {
            cout << adj[i][j] << " ";
        }
        cout << endl;
    }

    vector<bool> visited(adj.size(), false);
    int source;
    cout << "Enter the source node:- " << endl;
    cin >> source;
    if (source >= 0 && source < v) {
        bfs(source, visited, adj);
    } else {
        cout << "Invalid source node!" << endl;
    }
    return 0;
}
