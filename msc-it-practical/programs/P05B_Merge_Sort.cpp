// Practical 5(B): Merge Sort with Execution Time (n = 1000, 2000, 3000)
#include <iostream>
#include <ctime>
#include <cstdlib>
using namespace std;

void merge(int *array, int s, int e) {
    int mid = s + (e - s) / 2;
    int len1 = (mid - s) + 1;
    int len2 = (e - mid);

    int *First = new int[len1];
    int *Second = new int[len2];

    int k = s;
    for (int i = 0; i < len1; i++) {
        First[i] = array[k++];
    }
    for (int i = 0; i < len2; i++) {
        Second[i] = array[k++];
    }

    int i = 0, j = 0;
    k = s;
    while (i < len1 && j < len2) {
        if (First[i] < Second[j]) {
            array[k++] = First[i++];
        } else {
            array[k++] = Second[j++];
        }
    }
    while (i < len1) {
        array[k++] = First[i++];
    }
    while (j < len2) {
        array[k++] = Second[j++];
    }

    delete[] First;
    delete[] Second;
}

void mergeSort(int *arr, int s, int e) {
    if (s < e) {
        int mid = s + (e - s) / 2;
        mergeSort(arr, s, mid);
        mergeSort(arr, mid + 1, e);
        merge(arr, s, e);
    }
}

void takeInput(int *arr, int len) {
    if (len < 11) {
        cout << "Enter " << len << " elements in array:- " << endl;
        for (int i = 0; i < len; i++) {
            cin >> arr[i];
        }
    } else {
        for (int i = 0; i < len; i++) {
            arr[i] = rand();
        }
    }
}

void print(int *arr, int len) {
    cout << "Printing the elements:- " << endl;
    for (int i = 0; i < len; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
}

int main() {
    srand(time(0));
    int len;
    cout << "Enter the length of array (e.g., 1000, 2000, 3000): " << endl;
    cin >> len;
    int *arr = new int[len];

    takeInput(arr, len);

    clock_t start = clock();
    mergeSort(arr, 0, len - 1);
    clock_t end = clock();

    if (len <= 50) {
        print(arr, len);
    }
    double time_taken = double(end - start) / CLOCKS_PER_SEC;
    cout << "Time taken by Merge Sort is: " << time_taken << " sec" << endl;

    delete[] arr;
    return 0;
}
