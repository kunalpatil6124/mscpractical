// Practical 1(A): Program for Max Heap using Insert
#include <iostream>
#include <cmath>
#include <cstdlib>
using namespace std;

void insert(int* arr, int ele, int &size) {
    size = size + 1;
    int parent = size / 2;
    int child = size;
    while (parent > 0) {
        if (arr[parent] < ele) {
            arr[child] = arr[parent];
            child = parent;
            parent = parent / 2;
        } else {
            break;
        }
    }
    arr[child] = ele;
}

void print(int* arr, int &size) {
    for (int i = 1; i <= size; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
}

int main() {
    int len;
    cout << "Enter length of the array: - " << endl;
    cin >> len;
    int *arr = new int[len + 1];
    int ele, no;
    int size = 0;

    while (true) {
        cout << "Enter 1. for insert  2. for printing  3. for exit" << endl;
        cin >> no;
        switch (no) {
            case 1:
                if (size >= len) {
                    cout << "Heap is full!" << endl;
                    break;
                }
                cout << "Enter element you want to insert" << endl;
                cin >> ele;
                insert(arr, ele, size);
                break;
            case 2:
                cout << "Printing the elements:- " << endl;
                print(arr, size);
                break;
            case 3:
                delete[] arr;
                exit(0);
            default:
                cout << "Invalid choice!" << endl;
        }
    }
    return 0;
}
