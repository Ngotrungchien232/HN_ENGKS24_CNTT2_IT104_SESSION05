class Employee {
    // Thuộc tính với các mức phạm vi truy cập khác nhau
    public name: string;       // Public
    protected company: string; // Protected
    private phone: string;     // Private

    // Constructor để khởi tạo
    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    // Phương thức in thông tin
    public printInfo(): void {
        console.log("Tên nhân viên: " + this.name);
        console.log("Công ty: " + this.company);
        console.log("Số điện thoại: " + this.phone);
    }
}

// Tạo đối tượng và gọi phương thức
let emp = new Employee("ngo truung chien", "dev", "0123456789");
emp.printInfo();
