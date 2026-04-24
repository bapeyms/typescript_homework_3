function logger<T extends {new (...args: any[]): {}}> (target: T): T {
    return class extends target {
        constructor(...args: any[]) {
             console.log(`Creating new ${target.name}`);
             super(...args);
        }
    }
}

// {new (...args: any[]): {}}
// new - виклик через new
// (...args: any[]) - приймає будь-яку к-сть аргументів будь-якого типу
// : {} - повертає об'єкт

abstract class Vehicle {
    protected name: string;
    protected averageSpeed: number;
    protected costPerKm: number;
    protected maxPayload: number;
    constructor(name: string, averageSpeed: number, costPerKm: number, maxPayload: number) {
        this.name = name;
        this.averageSpeed = averageSpeed;
        this.costPerKm = costPerKm;
        this.maxPayload = maxPayload;
    }
    abstract getName() :string;
    abstract calculateTime(distance: number): number;
    abstract calculateCost(distance: number, weight: number): number;
}

@logger
class Automobile extends Vehicle {
    private _fuelConsumption: number;
    private _fuelPrice: number;
    constructor(name: string, averageSpeed: number, costPerKm: number, maxPayload: number,
        fuelConsumption: number, fuelPrice: number) {
            super("Automobile", averageSpeed, costPerKm, maxPayload);
            this._fuelConsumption = fuelConsumption;
            this._fuelPrice = fuelPrice;
        }
    getName(): string {
        return this.name;
    }
    calculateTime(distance: number): number {
        let result: number = distance / this.averageSpeed;
        return result;
    }
    calculateCost(distance: number, weight: number): number {
        if (weight > this.maxPayload) {
            console.log("Automobile is overloaded! Transportation is impossible!");
            return Infinity;
        }
        let result = (distance / 100) * this._fuelConsumption * this._fuelPrice;
        return result;
    }
}

@logger
class Bicycle extends Vehicle {
    private _riderStamina: number;
    constructor(name: string, averageSpeed: number, costPerKm: number, maxPayload: number,
        riderStamina: number) {
            super("Bicycle", averageSpeed, costPerKm, maxPayload);
            this._riderStamina = riderStamina;
        }
    getName(): string {
        return this.name;
    }
    calculateTime(distance: number): number {
        let pureTime: number = distance / this.averageSpeed;
        let restStops: number = Math.floor(distance * this._riderStamina);
        let restTime: number = restStops * 0.5;

        let result: number = pureTime + restTime;
        return result;
    }
    calculateCost(distance: number, weight: number): number {
        if (weight > this.maxPayload) {
            console.log("Too heavy for a bicycle!");
            return Infinity;
        }

        let baseCost: number = distance * this.costPerKm;
        let weightFactor: number = weight * 0.5;

        let result: number = baseCost + weightFactor;
        return result;
    }
}

@logger
class Cart extends Vehicle {
    private _horseNumber: number;
    private _fodderCostPerDay: number;
    constructor(name: string, averageSpeed: number, costPerKm: number, maxPayload: number,
        horseNumber: number, fodderCostPerDay: number) {
            super("Cart", averageSpeed, costPerKm, maxPayload);
            this._horseNumber = horseNumber;
            this._fodderCostPerDay = fodderCostPerDay;
        }
    
    getName(): string {
        return this.name;
    }
    calculateTime(distance: number): number {
        let travelTime: number = distance / this.averageSpeed;
        let daysInTrip: number = Math.floor(travelTime / 14);

        let result: number = travelTime + (daysInTrip * 10);
        return result;
    }
    calculateCost(distance: number, weight: number): number {
        if (weight > this.maxPayload * this._horseNumber) {
            console.log("The horses will not budge!");
            return Infinity;
        }

        let totalHours: number = this.calculateTime(distance);
        let totalDays: number = Math.ceil(totalHours / 24);
        let fodderTotal: number = totalDays * this._horseNumber *this._fodderCostPerDay;
        let maintenance: number = distance * this.costPerKm;

        let result: number = fodderTotal + maintenance;
        return result;
    }
}

let v1 = new Automobile("", 20, 30, 40, 50, 60);
let v2 = new Bicycle("", 30, 40, 50, 43);
let v3 = new Cart("", 34, 56, 78, 34, 23);