// Practical 1(B): Program for Max Heap using Adjust / Heapify
#include <iostream>
#include <cmath>
#include <ctime>
#include <cstdlib>
#include <utility>
using namespace std;

void Adjust(int* arr, int i, int n) {
    int largeChild = 0;
    int parent = i;
    bool done = false;
    while (parent * 2 <= n && !done) {
        if (parent * 2 + 1 <= n && arr[parent * 2] < arr[parent * 2 + 1]) {
            largeChild = parent * 2 + 1;
        } else {
            largeChild = parent * 2;
        }
        if (arr[parent] < arr[largeChild]) {
            swap(arr[parent], arr[largeChild]);
            parent = largeChild;
        } else {
            done = true;
        }
    }
}

void Heapify(int* arr, int n) {
    for (int i = n / 2; i > 0; i--) {
        Adjust(arr, i, n);
    }
}

void print(int* arr, int len) {
    for (int i = 1; i <= len; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
}

void takeInput(int* arr, int len) {
    if (len <= 10) {
        cout << "Enter " << len << " elements:" << endl;
        for (int i = 1; i <= len; i++) {
            cin >> arr[i];
        }
    } else {
        for (int i = 1; i <= len; i++) {
            arr[i] = rand();
        }
    }
}

int main() {
    srand(time(0));
    clock_t start, end;
    int len;
    cout << "Enter length of the array: " << endl;
    cin >> len;
    int *arr = new int[len + 1];

    takeInput(arr, len);
    start = clock();
    Heapify(arr, len);
    end = clock();

    print(arr, len);
    double time_taken = double(end - start) / CLOCKS_PER_SEC;
    cout << "Time required for program to execute is:- " << time_taken << " sec" << endl;

    delete[] arr;
    return 0;
}
