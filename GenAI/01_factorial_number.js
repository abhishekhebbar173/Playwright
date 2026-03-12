// compute n! iteratively
function factorial(n) {
    if (n < 0) {
        throw new Error('factorial not defined for negative numbers');
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

console.log('Factorial of 5:', factorial(5)); // 120
console.log('Factorial of 0:', factorial(0)); // 1
console.log('Factorial of 1:', factorial(1)); // 1  
