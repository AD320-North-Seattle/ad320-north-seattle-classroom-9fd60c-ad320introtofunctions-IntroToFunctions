
const subtract = function(a, b) {
    return a - b;
}

const multiply = (a, b) => a * b;

function divide(a, b) {
    if (b == 0) {
        return "Cannot divide by zero"
    }
    return a / b;
}

let map = new Map ([
    ["+", add],
    ["-", subtract],
    ["*", multiply],
    ["/", divide]
]);

function calculate(a, b, operation) {
    return map.get(operation)(a, b);
}

console.log(calculate(5, 3, "*"));

function add(a, b) {
    return a + b;
}

const oddEven = function(num){
    if (a % 2 === 0) return "even";
    return "odd";
}