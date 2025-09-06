/**
 * class -> template for making object
 *
 * properties
 *
 * method(a special type of method inside a class without the function keyword)
 *
 *
 *
 *
 *
 */

class Players {
  //special method for each class

  //   constructor(name) {
  //     console.log("calling constructor method", name); //calling constructor method done
  //   }

  constructor(name, age) {
    this.name = name;
    this.age = age;
    this.location = "Bangladesh"; //can give default value for all
  }

  //methods
  goal() {
    console.log("score a goal");
  }

  getPlayerName() {
    return "borsa";
  }

  //all these functions only call by the individual class name
}

const player1 = new Players("Naymer", 40);
const player2 = new Players("Messi", 60);
// player1.goal();
console.log(player1); //Players { name: 'Naymer', age: 40, location: 'Bangladesh' }

console.log(player2); //Players { name: 'Messi', age: 60, location: 'Bangladesh' }
