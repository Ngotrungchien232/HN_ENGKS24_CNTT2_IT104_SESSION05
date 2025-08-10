"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    year;
    company;
    id;
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    printInfo() {
        alert("ID: " + this.id +
            "  Tên xe: " + this.name +
            "  Năm sản xuất: " + this.year +
            " Hãng sản xuất: " + this.company);
    }
}
let car = new Vehicle(1, "Toyota Camry", 2022, "Toyota");
car.printInfo();
