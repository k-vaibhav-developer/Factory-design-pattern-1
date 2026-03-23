import CarFactory from "./CarFactory.js";

const car1 = CarFactory.createCar("BMW");
const car2 = CarFactory.createCar("Audi");
const car3 = CarFactory.createCar("Tesla");

car1.drive();
car2.drive();
car3.drive();

// const car4 = CarFactory.createCar("Toyota");