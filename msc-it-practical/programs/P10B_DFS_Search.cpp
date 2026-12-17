// Practical 10(B): Depth First Search (DFS)
#include <iostream>
#include <vector>
#include <stack>
using namespace std;

void DFS(vector<vector<int>> &arr, int s) {
    stack<int> q;
    vector<bool> vis(arr.size(), false);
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
    cout << endl;
}

int main() {
    int v;
    cout << "Enter no of vertices" << endl;
    cin >> v;
    vector<vector<int>> arr(v, vector<int>(v, 0));

    int edge;
    cout << "Enter no of edges you want to insert" << endl;
    cin >> edge;
    for (int i = 0; i < edge; i++) {
        int a, b;
        cin >> a >> b;
        arr[a][b] = 1;
        arr[b][a] = 1;
    }

    int source;
    cout << "Enter source Node:- " << endl;
    cin >> source;
    if (source >= 0 && source < v) {
        DFS(arr, source);
    } else {
        cout << "Invalid source node!" << endl;
    }
    return 0;
}
