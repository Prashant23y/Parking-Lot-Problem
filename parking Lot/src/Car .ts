class Car implements Vehicle {
    constructor(public number: string) { }
    type = VehicleType.CAR;
}

class EVCar implements Vehicle {
    constructor(public number: string) { }
    type = VehicleType.EV_CAR;
}
