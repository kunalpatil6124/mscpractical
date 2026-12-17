// Practical 11(A): Breadth First Traversal (BFT - All Components)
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
}

int main() {
    int v;
    cout << "Enter no of vertices : " << endl;
    cin >> v;
    vector<vector<int>> adj(v, vector<int>(v, 0));

    int e;
    cout << "Enter no of edges in the graph: " << endl;
    cin >> e;
    for (int i = 0; i < e; i++) {
        int a, b;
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

    cout << "BFT Traversal: ";
    vector<bool> visited(adj.size(), false);
    for (size_t i = 0; i < adj.size(); i++) {
        if (!visited[i]) {
            bfs(i, visited, adj);
        }
    }
    cout << endl;
    return 0;
}
