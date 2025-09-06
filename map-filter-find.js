const students = [
  { id: 1, name: "Abul", marks: 65 },
  { id: 2, name: "Babul", marks: 70 },
  { id: 3, name: "Kabul", marks: 85 },
  { id: 4, name: "Dabul", marks: 96 },
  { id: 5, name: "Tabul", marks: 76 },
];

const names = students.map((student) => student.marks);
const goodStudents = students.filter((student) => student.marks > 80);
const goodStudent = students.find((student) => student.marks > 80);
console.log(goodStudent);
