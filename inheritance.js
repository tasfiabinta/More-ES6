class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  eat() {
    console.log(`${this.name} is eating`);
  }
}

class Dog extends Animal {
  constructor(name, age, breed) {
    super(name, age);
    this.breed = breed;
  }

  bark() {
    console.log(`${this.name} is barking`);
  }
}
class Cat extends Animal {
  constructor(name, age, color) {
    super(name, age);
    this.color = color;
  }

  meow() {
    console.log(`${this.name} is meowing`);
  }
}

const dog1 = new Dog("Toffy", 3, "German");
const cat1 = new Cat("Youngi", 4, "orange");

dog1.eat(); //Toffy is eating

dog1.bark(); //Toffy is barking

cat1.eat(); //Youngi is eating

cat1.meow(); //Youngi is meowing

console.log(cat1); //Cat { name: 'Youngi', age: 4, color: 'orange' }

console.log(dog1); //Dog { name: 'Toffy', age: 3, breed: 'German' }
