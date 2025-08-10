class Vehicle {
    public name: string;
    protected year: number;
    private company: string;
    public readonly id: number;

    constructor(id: number, name: string, year: number, company: string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

    public printInfo(): void {
        alert(
            "ID: " + this.id +
            "  Tên xe: " + this.name +
            "  Năm sản xuất: " + this.year +
            " Hãng sản xuất: " + this.company
        );
    }
}

let car = new Vehicle(1, "Toyota Camry", 2022, "Toyota");
car.printInfo();
