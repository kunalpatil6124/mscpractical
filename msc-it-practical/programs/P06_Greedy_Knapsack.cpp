// Practical 6: Greedy (Fractional) Knapsack Problem
#include <iostream>
#include <utility>
using namespace std;

int main() {
    int cap, n;
    cout << "Enter capacity" << endl;
    cin >> cap;
    cout << "Enter no of weights and profits" << endl;
    cin >> n;

    int *profit = new int[n];
    int *weight = new int[n];

    // Taking input
    cout << "Enter profit then weight:- " << endl;
    for (int i = 0; i < n; i++) {
        cin >> profit[i] >> weight[i];
    }

    // Selection sort to order items by profit/weight ratio descending
    for (int i = 0; i < n; i++) {
        int maxIndex = i;
        for (int j = i + 1; j < n; j++) {
            if (float(profit[maxIndex]) / float(weight[maxIndex]) < float(profit[j]) / float(weight[j])) {
                maxIndex = j;
            }
        }
        swap(profit[maxIndex], profit[i]);
        swap(weight[maxIndex], weight[i]);
    }

    // Greedy Knapsack
    float ans = 0;
    for (int i = 0; i < n; i++) {
        if (weight[i] > cap) {
            ans += (float(cap) / float(weight[i])) * profit[i];
            break;
        }
        ans += profit[i];
        cap = cap - weight[i];
    }

    cout << "The answer for the knapsack problem is :- " << ans << endl;

    delete[] profit;
    delete[] weight;
    return 0;
}
