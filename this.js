//'this' is used in various way

class Vehicle {
  #tin;
  constructor(type, brand, price) {
    this.type = type;
    this.brand = brand;
    this.price = price;
    this.#tin = "12SD4598MY";
  }
  getTin() {
    return this.#tin; //only access from private method
  }
  getThis() {
    //console.log(this); //this means the object that created by the class
  }
}

const toyota = new Vehicle("Car", "Toyota", 500000);
//console.log(toyota.#tin);//can not call
console.log(toyota);

toyota.getThis();

//this in normal object.. if it is declared in a function in that object then it is called the object

const student = {
  name: "Nazah",
  age: 20,
  class: 11,
  getScore: function () {
    console.log(this);
  },

  getScoreArrow: () => {
    console.log(this);
  },
};

student.getScore(); //{ name: 'Nazah', age: 20, class: 11, getScore: [Function: getScore] } .......it calls the whole object

//this in an arrow function in the normal object
student.getScoreArrow(); //{}.......it calls empty object..

//explore more from chatgpt: prototypical chaining

/**
 * encapsuling : hide any element
 *
 * use #tin
 *
 * can declare inside class method but can not modify or call outside
 */
