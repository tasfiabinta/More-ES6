//dot vs bracket notation

const student = {
  name: "rani",
  1: 20,

  age: 20,

  salary: 20000,
};

//dot natation

const studentName = student.name;
console.log(studentName);

// Syntax: object.propertyName

// Property name is written directly as an identifier (not a string).

// Allowed only if the key is a valid identifier (letters, numbers, _, $, no spaces, no -, not starting with a number).

//Easier and shorter to read/write.

//limitations of dot notation : can't access string, special character such as hyphen .

/**--------------------------------------------------------------------------------------*/
//---------------------------------------------------------------------------------------//

//bracket notation

const num = student[1];
console.log(num);

const studentName2 = student["name"];
console.log(studentName2);

//also access this way using bracket notation
const propertyName = "name";
console.log(student[propertyName]); //rani

//bracket notation can access all the properties including special characters .

// Syntax: object["propertyName"]

// Property key is given as a string inside [].

// Allows:

// Keys with spaces or special characters

// Dynamic property names (using variables)

// Slightly longer, but more flexible.
