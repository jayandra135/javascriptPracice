//time and space complexity

const arr = [1, 3, 4, 2, 9];

console.log(arr[3]); // O(1) ===>constant time

for (let i = 0; i < arr.length; i++) {
  console.log("arr", arr[i]);
} // O(n) ===> Linear time

for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) {
    console.log(i, j);
  }
} //O(n2) ===> quadratic time

for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) {
    for (let k = 0; k < n; k++) {
      console.log(i, j, k);
    }
  }
} // O(n3)

// binary search
[1, 2, 3, 4, 5, 6, 7, 8];
// find 8
//Instead of checking one by one: find middle and ignore left hadlf and compare it find half
//Har step me half data remove ho raha hai.

// so its should be O(log n)

// space complexity
//Program extra memory kitni use kar raha hai.
let num = 10;
let sum = 0;
// complexity // O(1)

// 1 loop          => O(n)

// 2 loops         => O(n²)

// 3 loops         => O(n³)

// Half each time  => O(log n)

// Divide & Merge  => O(n log n)

// Extra Array     => O(n) Space

// Only Variables  => O(1) Space

//=====================
//Big O, Big Omega (Ω), Big Theta (Θ)

//[10, 20, 30, 40, 50]
// Agar target = 10. 1st position pe mil gaya

// Agar target = 50 poora array traverse karna padega

//Agar target = 100 poora array traverse karke bhi nahi milega

// To same algorithm ke multiple cases ho gaye.
// Isi liye:

// Big O → Worst Case
// Big Ω (Omega) → Best Case
// Big Θ (Theta) → Average/Tight Bound

// 1. Big O (Worst Case) Big O tells the upper bound or worst-case complexity of an algorithm.
// Maximum kitna time lag sakta hai?

for (let i = 0; i < n; i++) {
  console.log(i);
}

// n times. Complexity:O(n)

// Linear Search Example

// search([10,20,30,40,50], 50);
// 5 comparisons. Worst case:Target last me hoya exist hi na kare Complexity:O(n)

// 2. Big Omega (Ω). Minimum kitna time lag sakta hai?

// Same Linear Search. search([10,20,30,40,50], 10);
// to find 10 one operation it will take to find3

// Big Omega represents the lower bound or best-case complexity.

// 3. Big Theta (Θ)

// Generally algorithm kitna time leta hai? Average ya exact growth ko represent karta hai.
