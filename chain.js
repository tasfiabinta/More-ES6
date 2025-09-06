const student = {
  name: "rani",
  1: 20,

  age: 20,
  family: {
    title: "Ali",
    // mother: {
    //   name: "ammu",
    //   age: 60,
    // },
  },
  salary: 20000,
};

console.log(student.family.title);
//console.log(student.family.mother.age);//60
console.log(student.family.mother?.age); //undefined ....(?) is called optional chain
