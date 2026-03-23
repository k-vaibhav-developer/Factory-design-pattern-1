import { BMW, Audi, Tesla } from "./Car.js"
class CarFactory {
    static createCar(type){
        switch(type){
            case "BMW":
                return new BMW();
            case "Audi":
                return new Audi();
            case "Tesla":
                return new Tesla();
            default:
                throw new Error("Invalid car type");
        }
    }
}

export default CarFactory;