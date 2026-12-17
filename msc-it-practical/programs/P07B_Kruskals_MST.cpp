// Practical 7(B): Minimum-Cost Spanning Tree using Kruskal's Algorithm
#include <iostream>
#include <climits>
using namespace std;

#define V 4
int parent[V];

int find(int i) {
    while (parent[i] != i)
        i = parent[i];
    return i;
}

void union1(int i, int j) {
    int a = find(i);
    int b = find(j);
    parent[a] = b;
}

void kruskalMST(int cost[V][V]) {
    int mincost = 0;
    for (int i = 0; i < V; i++)
        parent[i] = i;

    int edge_count = 0;
    while (edge_count < V - 1) {
        int min = INT_MAX, a = -1, b = -1;
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (find(i) != find(j) && cost[i][j] < min) {
                    min = cost[i][j];
                    a = i;
                    b = j;
                }
            }
        }
        if (a != -1 && b != -1) {
            union1(a, b);
            cout << "Edge : " << edge_count++
                 << " (" << a << " , " << b << ")"
                 << " cost: " << min << endl;
            mincost += min;
        } else {
            cout << "Graph is disconnected!" << endl;
            break;
        }
    }
    cout << "Minimum cost = " << mincost << endl;
}

int main() {
    int cost[V][V] = {};
    cout << "Enter the " << V << "x" << V << " adjacency matrix (0 for no edge):" << endl;
    /* Sample Input:
       0 2 0 0
       2 0 6 2
       0 6 0 2
       0 2 2 0
    */
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            cin >> cost[i][j];
            if (cost[i][j] == 0) {
                cost[i][j] = INT_MAX;
            }
        }
    }
    kruskalMST(cost);
    return 0;
}
