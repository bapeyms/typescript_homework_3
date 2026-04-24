"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
function logger(target) {
    return class extends target {
        constructor(...args) {
            console.log(`Creating new ${target.name}`);
            super(...args);
        }
    };
}
// {new (...args: any[]): {}}
// new - виклик через new
// (...args: any[]) - приймає будь-яку к-сть аргументів будь-якого типу
// : {} - повертає об'єкт
class Vehicle {
    name;
    averageSpeed;
    costPerKm;
    maxPayload;
    constructor(name, averageSpeed, costPerKm, maxPayload) {
        this.name = name;
        this.averageSpeed = averageSpeed;
        this.costPerKm = costPerKm;
        this.maxPayload = maxPayload;
    }
}
let Automobile = (() => {
    let _classDecorators = [logger];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = Vehicle;
    var Automobile = class extends _classSuper {
        static { _classThis = this; }
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
            Automobile = _classThis = _classDescriptor.value;
            if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
            __runInitializers(_classThis, _classExtraInitializers);
        }
        _fuelConsumption;
        _fuelPrice;
        constructor(name, averageSpeed, costPerKm, maxPayload, fuelConsumption, fuelPrice) {
            super("Automobile", averageSpeed, costPerKm, maxPayload);
            this._fuelConsumption = fuelConsumption;
            this._fuelPrice = fuelPrice;
        }
        getName() {
            return this.name;
        }
        calculateTime(distance) {
            let result = distance / this.averageSpeed;
            return result;
        }
        calculateCost(distance, weight) {
            if (weight > this.maxPayload) {
                console.log("Automobile is overloaded! Transportation is impossible!");
                return Infinity;
            }
            let result = (distance / 100) * this._fuelConsumption * this._fuelPrice;
            return result;
        }
    };
    return Automobile = _classThis;
})();
let Bicycle = (() => {
    let _classDecorators = [logger];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = Vehicle;
    var Bicycle = class extends _classSuper {
        static { _classThis = this; }
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
            Bicycle = _classThis = _classDescriptor.value;
            if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
            __runInitializers(_classThis, _classExtraInitializers);
        }
        _riderStamina;
        constructor(name, averageSpeed, costPerKm, maxPayload, riderStamina) {
            super("Bicycle", averageSpeed, costPerKm, maxPayload);
            this._riderStamina = riderStamina;
        }
        getName() {
            return this.name;
        }
        calculateTime(distance) {
            let pureTime = distance / this.averageSpeed;
            let restStops = Math.floor(distance * this._riderStamina);
            let restTime = restStops * 0.5;
            let result = pureTime + restTime;
            return result;
        }
        calculateCost(distance, weight) {
            if (weight > this.maxPayload) {
                console.log("Too heavy for a bicycle!");
                return Infinity;
            }
            let baseCost = distance * this.costPerKm;
            let weightFactor = weight * 0.5;
            let result = baseCost + weightFactor;
            return result;
        }
    };
    return Bicycle = _classThis;
})();
let Cart = (() => {
    let _classDecorators = [logger];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    let _classSuper = Vehicle;
    var Cart = class extends _classSuper {
        static { _classThis = this; }
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
            __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
            Cart = _classThis = _classDescriptor.value;
            if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
            __runInitializers(_classThis, _classExtraInitializers);
        }
        _horseNumber;
        _fodderCostPerDay;
        constructor(name, averageSpeed, costPerKm, maxPayload, horseNumber, fodderCostPerDay) {
            super("Cart", averageSpeed, costPerKm, maxPayload);
            this._horseNumber = horseNumber;
            this._fodderCostPerDay = fodderCostPerDay;
        }
        getName() {
            return this.name;
        }
        calculateTime(distance) {
            let travelTime = distance / this.averageSpeed;
            let daysInTrip = Math.floor(travelTime / 14);
            let result = travelTime + (daysInTrip * 10);
            return result;
        }
        calculateCost(distance, weight) {
            if (weight > this.maxPayload * this._horseNumber) {
                console.log("The horses will not budge!");
                return Infinity;
            }
            let totalHours = this.calculateTime(distance);
            let totalDays = Math.ceil(totalHours / 24);
            let fodderTotal = totalDays * this._horseNumber * this._fodderCostPerDay;
            let maintenance = distance * this.costPerKm;
            let result = fodderTotal + maintenance;
            return result;
        }
    };
    return Cart = _classThis;
})();
let v1 = new Automobile("", 20, 30, 40, 50, 60);
let v2 = new Bicycle("", 30, 40, 50, 43);
let v3 = new Cart("", 34, 56, 78, 34, 23);
