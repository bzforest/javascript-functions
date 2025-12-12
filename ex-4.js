// Start coding here
let add = ( a , b ) => {
    return a + b
};
console.log(add(10,5));

let subtract = (a,b)  => {
    return a - b 
}
console.log(subtract(10,5));

let multtiply = (a , b) => {
    return  a * b
}
console.log(multtiply(10,5));

let divide = (a,b) => {
    return  a / b
}
console.log(divide(100,2));


let calculator = {
    add : add,
    subtract : subtract,
    multtiply : multtiply,
    divide : divide,
};

let addResult = calculator.add(10,20);
console.log(addResult);

let divideResult = calculator.divide(3000,10);
console.log(divideResult);
