// Practical 4: Binary Search with Execution Time (n = 1000, 2000, 3000)
#include <iostream>
#include <algorithm>
#include <ctime>
#include <cstdlib>
using namespace std;

bool binary_Search(int* arr, int len, int search, int &index) {
    int s = 0;
    int e = len - 1;
    while (s <= e) {
        int mid = s + (e - s) / 2;
        if (arr[mid] == search) {
            index = mid;
            return true;
        } else if (arr[mid] < search) {
            s = mid + 1;
        } else {
            e = mid - 1;
        }
    }
    return false;
}

void takeInput(int* arr, int len) {
    if (len <= 10) {
        cout << "Enter " << len << " sorted elements in the array:- " << endl;
        for (int i = 0; i < len; i++) {
            cin >> arr[i];
        }
    } else {
        for (int i = 0; i < len; i++) {
            arr[i] = rand();
        }
        sort(arr, arr + len);
        cout << "Generated & sorted " << len << " random elements. Sample element at mid: " << arr[len / 2] << endl;
    }
}

int main() {
    srand(time(0));
    int len;
    cout << "Enter length of the array (e.g., 1000, 2000, 3000): " << endl;
    cin >> len;
    int *arr = new int[len];
    takeInput(arr, len);

    clock_t start, end;
    cout << "Enter element you want to search in the given array: " << endl;
    int search;
    cin >> search;
    int index = 0;

    start = clock();
    bool found = binary_Search(arr, len, search, index);
    end = clock();

    if (found) {
        cout << "Element found: " << search << " at index no :- " << index << endl;
    } else {
        cout << "Element not found in the given array :- " << endl;
    }

    double time_taken = double(end - start) / CLOCKS_PER_SEC;
    cout << "The total time taken by the function is :: " << time_taken << " sec" << endl;

    delete[] arr;
    return 0;
}
