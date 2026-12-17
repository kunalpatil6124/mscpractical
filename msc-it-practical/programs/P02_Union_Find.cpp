// Practical 2: Union and Find Operation (Weighted Union & Collapsing Find)
#include <iostream>
#include <cstdlib>
using namespace std;

int parent[100], a[100], n;

int Find(int i) {
    int j = i;
    while (parent[j] > 0) {
        j = parent[j];
    }
    int k = i;
    while (k != j) {
        int t = parent[k];
        parent[k] = j;
        k = t;
    }
    return j;
}

void Union(int i, int j) {
    int r1 = Find(i);
    int r2 = Find(j);
    if (r1 == r2) {
        cout << endl << "Both nodes are already in the same set. Root:- " << a[r1] << endl;
        return;
    }
    int x = parent[r1] + parent[r2];
    int m;
    if (parent[r1] > parent[r2]) {
        parent[r1] = r2;
        parent[r2] = x;
        m = r2;
    } else {
        parent[r2] = r1;
        parent[r1] = x;
        m = r1;
    }
    cout << endl << "Parent Node:- " << a[m] << endl;
}

int main() {
    int ch, i, j, k, m;
    cout << endl << "How many elements you want to enter (max 99): - " << endl;
    cin >> n;
    cout << endl << "Enter the elements:- " << endl;
    for (int idx = 1; idx <= n; idx++) {
        cin >> a[idx];
        parent[idx] = -1;
    }

    while (1) {
        cout << "Enter 1 for union  2 for find  3 for exit" << endl;
        cin >> ch;
        switch (ch) {
            case 1:
                cout << endl << "Enter the Union Node indices i, j (1 to " << n << "):- ";
                cin >> i >> j;
                Union(i, j);
                break;
            case 2:
                cout << endl << "Enter the element index for finding (1 to " << n << "):- ";
                cin >> k;
                m = Find(k);
                cout << endl << "The Root node index:- " << m << " (Value: " << a[m] << ")" << endl;
                break;
            case 3:
                exit(0);
            default:
                cout << "Invalid choice!" << endl;
        }
    }
    return 0;
}
