class Animal {
    constructor(name) {
        this.name = name;
    }

    speack() {
       console.log(`${this.name} made some noise!`);
    }
}

class Dog extends Animal {
    constructor(name) {
        super(name);
    }

    speack() {
         console.log(` ${this.name} barked!`);
    }
}

const animal = new Animal("Simba");
const dog = new Dog("Rex");

animal.speack();
dog.speack();