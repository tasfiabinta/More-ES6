const numbers = [2, 4, 6, 8, 9];

// const doubled = [];
// for (const num of numbers) {
//   const result = num * 2;
//   doubled.push(result);
// }

// console.log(doubled); //[ 4, 8, 12, 16, 18 ]

//-----------------------------------------------------------------
//there will be callback function,index,array inside map

// const doubleIt = (x) => x * 2;
// const doubled = numbers.map(doubleIt);
// console.log(doubled); //[ 4, 8, 12, 16, 18 ]

//-----------------------------------------------------------

//more easy way

const doubled = numbers.map((x) => x * 2);
//console.log(doubled); //[ 4, 8, 12, 16, 18 ]

const square = numbers.map((num) => num * num);
//console.log(square); //[ 4, 16, 36, 64, 81 ]

//map in array

const friends = ["Sanjida", "Sadia", "Taki", "Shifa"];
const nameLengths = friends.map((name) => name.length); //[ 7, 5, 4, 5 ]

const firstLetter = friends.map((name) => name[0].toLocaleLowerCase()); //[ 's', 's', 't', 's' ]

//multi line

// const result = numbers.map((num) => {
//   console.log(num * 3);
// });//6
// 12
// 18
// 24
// 27

//more than one parameters
// const result = numbers.map((num, index) => {
//   console.log(num * index);
// });

// console.log(result);
// 0
// 4
// 12
// 24
// 36
// [ undefined, undefined, undefined, undefined, undefined ]   // index can't be return by default

const result = numbers.map((num, index) => {
  console.log(num * index);
  return index;
});

console.log(result);

// 0
// 4
// 12
// 24
// 36
// [ 0, 1, 2, 3, 4 ]
