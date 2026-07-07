// reverse a number 1234

function reverseNumber(num) {
  let numDigit = num;
  let cubenum = 0;

  while (numDigit !== 0) {
    const digit = numDigit % 10;
    cubenum = cubenum + digit ** 3;
    console.log("cubenum", cubenum);
    numDigit = Math.floor(numDigit / 10);
  }
  console.log("Armstrong:", num == cubenum, "cubenum", cubenum);
}
reverseNumber(371);

function printDivisor(num) {
  let divarr = [];

  for (let i = 1; i <= Math.sqrt(num); i++) {
    if (num % i == 0) {
      divarr.push(i);

      if (i !== num / i) {
        divarr.push(num / i);
      }
    }
  }
  console.log("divarr", divarr);
}

printDivisor(40);

function checkPrime(num) {
  if (num <= 1) {
    console.log(false);
    return false;
  }
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i == 0) {
      console.log(false);
      return false;
    }
  }

  console.log(true);
}
checkPrime(2);

function findGCD(a, b) {
  let ans = 1;

  // for (let i = 1; i < Math.min(a, b); i++) {
  //   if (a % i == 0 && b % i == 0) {
  //     console.log("i", i);
  //     ans = i;
  //   }
  // }
  // return ans;

  while (b !== 0) {
    let rem = a % b;
    a = b;
    b = rem;
  }
  return a;
}
console.log("findGCD", findGCD(20, 15));

function recursiveFun(i, n) {
  if (i === n) return;

  console.log("recursiveFun");

  recursiveFun(i + 1, n);
}

recursiveFun(1, 3);
