// Practical 3: Find Minimum and Maximum from a Given Array (Divide & Conquer)
#include <iostream>
#include <climits>
using namespace std;

void MaxMin(int* arr, int s, int e, int &maxVal, int &minVal) {
    if (s == e) {
        if (arr[s] > maxVal) maxVal = arr[s];
        if (arr[s] < minVal) minVal = arr[s];
        return;
    }
    if (s < e) {
        int mid = (s + e) / 2;
        MaxMin(arr, s, mid, maxVal, minVal);
        MaxMin(arr, mid + 1, e, maxVal, minVal);
    }
}

int main() {
    int len;
    cout << "Enter length of the array :- " << endl;
    cin >> len;
    cout << "Enter elements in the array :- " << endl;
    int *arr = new int[len];
    for (int i = 0; i < len; i++) {
        cin >> arr[i];
    }

    int maxVal = INT_MIN;
    int minVal = INT_MAX;
    MaxMin(arr, 0, len - 1, maxVal, minVal);

    cout << "Maximum element from the array is :- " << maxVal << endl;
    cout << "Minimum element from the array is :- " << minVal << endl;

    delete[] arr;
    return 0;
}
