class Vehicle {
    name: string;
    year: number;
    company: string;

    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    // phuong thuc in thong tin
    getInfo(): string {
        return `ten: ${this.name}, nam san xuat: ${this.year}, hang: ${this.company}`;
    }
}

// tao hai doi tuong Vehicle 
const vehicle1 = new Vehicle("toyota", 2024, "sedan");
const vêhicle2 = new Vehicle("bmw i8", 2021, "sedan vip");

// in thong tin 
alert(vehicle1.getInfo());
alert(vêhicle2.getInfo());