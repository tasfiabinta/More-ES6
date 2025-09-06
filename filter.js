const numbers = [2, 34, 16, 8, 29];

// const greaterThan10= numbers.filter(x=> condition)

const greaterThan10 = numbers.filter((x) => x > 10);
console.log(greaterThan10); //[ 34, 16, 29 ]
