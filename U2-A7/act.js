// 1. FIBONACCI
function generarFibonacci(n = 10) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const s = [0, 1];
  for (let i = 2; i < n; i++) {
    s.push(s[i - 1] + s[i - 2]);
  }
  return s;
}

console.log("FIBONACCI");
console.log("n=1  →", generarFibonacci(1));
console.log("n=2  →", generarFibonacci(2));
console.log("n=10 →", generarFibonacci(10));
console.log("n=10 →", generarFibonacci());

// 2. FIZZBUZZ
function fizzBuzz(n = 15) {
  for (let i = 1; i <= n; i++) {
    if      (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3  === 0) console.log("Fizz");
    else if (i % 5  === 0) console.log("Buzz");
    else                   console.log(i);
  }
}

console.log("\nFIZZBUZZ");
fizzBuzz();