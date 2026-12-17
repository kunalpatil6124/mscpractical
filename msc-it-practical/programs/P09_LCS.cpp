// Practical 9: Longest Common Subsequence (LCS)
#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

void solve(string a, string b) {
    int m = a.length();
    int n = b.length();
    vector<vector<int>> arr(m + 1, vector<int>(n + 1, 0));

    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            if (i == 0 || j == 0)
                arr[i][j] = 0;
            else if (a[i - 1] == b[j - 1])
                arr[i][j] = arr[i - 1][j - 1] + 1;
            else
                arr[i][j] = max(arr[i - 1][j], arr[i][j - 1]);
        }
    }

    cout << endl << "Printing the LCS matrix :- " << endl;
    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            cout << arr[i][j] << " ";
        }
        cout << endl;
    }
    cout << "Longest common subsequence length is :- " << arr[m][n] << endl;
}

int main() {
    string a, b;
    cout << "Enter string first:- " << endl;
    cin >> a;
    cout << "Enter string second:- " << endl;
    cin >> b;
    solve(a, b);
    return 0;
}
