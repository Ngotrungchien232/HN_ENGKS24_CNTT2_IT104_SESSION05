"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    // Thuộc tính với các mức phạm vi truy cập khác nhau
    name; // Public
    company; // Protected
    phone; // Private
    // Constructor để khởi tạo
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    // Phương thức in thông tin
    printInfo() {
        console.log("Tên nhân viên: " + this.name);
        console.log("Công ty: " + this.company);
        console.log("Số điện thoại: " + this.phone);
    }
}
// Tạo đối tượng và gọi phương thức
let emp = new Employee("ngo truung chien", "dev", "0123456789");
emp.printInfo();
