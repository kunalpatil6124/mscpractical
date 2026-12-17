// Practical 7(A): Minimum-Cost Spanning Tree using Prim's Algorithm
#include <iostream>
#include <vector>
#include <climits>
using namespace std;

#define V 5

void primMST(int cost[V][V]) {
    vector<bool> inMST(V, false);
    inMST[0] = true;
    int edge_count = 0, mincost = 0;

    while (edge_count < V - 1) {
        int min = INT_MAX, a = -1, b = -1;
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (cost[i][j] < min) {
                    if (inMST[i] == true && inMST[j] == false) {
                        min = cost[i][j];
                        a = i;
                        b = j;
                    }
                }
            }
        }
        if (a != -1 && b != -1) {
            cout << "Edge :" << edge_count++ << " (" << a << " , " << b << ")"
                 << " cost: " << min << endl;
            mincost = mincost + min;
            inMST[b] = inMST[a] = true;
        } else {
            cout << "Graph is disconnected!" << endl;
            break;
        }
    }
    cout << endl << "Minimum cost = " << mincost << endl;
}

int main() {
    int cost[V][V] = {};
    cout << "Enter the " << V << "x" << V << " adjacency matrix input (0 for no edge):" << endl;
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            cin >> cost[i][j];
            if (cost[i][j] == 0) {
                cost[i][j] = INT_MAX;
            }
        }
    }
    cout << endl;
    primMST(cost);
    return 0;
}
