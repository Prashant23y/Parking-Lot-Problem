enum VehicleType {
    BIKE = "BIKE",
    CAR = "CAR",
    TRUCK = "TRUCK",
    EV_CAR = "EV_CAR"
}

interface Vehicle {
    number: string;
    type: VehicleType;
}
