//kind of shortcut version of loop
const numbers = [3, 4, 34, 16, 8, 29];

// let sum = 0;
// for (const num of numbers) {
//   sum = sum + num;
// }

// console.log(sum); //94

const total = numbers.reduce((acc, curr) => acc + curr, 0); //94
//acc = accumulate means combine the elements
//curr = currentValue means the result after every sum
//0 = initial value....don't need to understand now
console.log(total);
