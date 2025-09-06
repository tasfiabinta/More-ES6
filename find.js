//find(): only return the first element of the array that fulfil the condition

const numbers = [3, 4, 34, 16, 8, 29];
const firstEven = numbers.find((x) => x % 2 === 0);
//console.log(firstEven); //4

// function min(nums) {
//   return Math.min(nums);
// }
// console.log(min([1, 3, 2])); //NaN

// const nums = [1, 2, 3, 4, 5];
// let output = nums.filter((n) => n % 2);
// console.log(output); [ 1, 3, 5 ]
