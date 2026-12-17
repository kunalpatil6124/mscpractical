// Practical 8: All-Pairs Shortest Path using Floyd-Warshall Algorithm
#include <iostream>
#include <algorithm>
#define V 4
using namespace std;

void floydWarshal(int costMat[V][V]) {
    int cost[V][V];
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            cost[i][j] = costMat[i][j];
        }
    }

    // Floyd-Warshall algorithm
    for (int k = 0; k < V; k++) {
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (cost[i][k] != 999 && cost[k][j] != 999) {
                    cost[i][j] = min(cost[i][j], cost[i][k] + cost[k][j]);
                }
            }
        }
    }

    cout << "The shortest path matrix:" << endl;
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            cout << cost[i][j] << " ";
        }
        cout << endl;
    }
}

int main() {
    int costMat[V][V];
    cout << "Enter " << V << "x" << V << " cost matrix (-1 for infinity):" << endl;
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            cin >> costMat[i][j];
            if (costMat[i][j] == -1) {
                costMat[i][j] = 999;
            }
        }
    }
    floydWarshal(costMat);
    return 0;
}
