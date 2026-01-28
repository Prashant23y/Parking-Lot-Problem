class ParkingSlot {
    constructor(
        public id: string,
        public floor: number,
        public isEVReserved: boolean = false
    ) { }

    occupied: boolean = false;
    vehicle?: Vehicle;

    canPark(vehicle: Vehicle): boolean {
        if (this.occupied) return false;
        if (this.isEVReserved && vehicle.type !== VehicleType.EV_CAR) {
            return false;
        }
        return true;
    }

    park(vehicle: Vehicle) {
        this.vehicle = vehicle;
        this.occupied = true;
    }

    unpark() {
        this.vehicle = undefined;
        this.occupied = false;
    }
}
