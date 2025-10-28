
function fibonacci(n) {
    if (n === 0) return 0;
    if (n === 1) return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

const n = 7; 
console.log(`The ${n}th Fibonacci number is ${fibonacci(n)}.`);

export default { fibonacci };
