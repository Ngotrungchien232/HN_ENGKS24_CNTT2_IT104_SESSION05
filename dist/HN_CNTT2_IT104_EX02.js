"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    age;
    email;
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    getInfo() {
        return `Student id: ${this.id}, age: ${this.age}, email: ${this.email}`;
    }
}
// mang chua sinh vien 
const students = [];
// them sinh vien vao mang 
students.push(new Student(1, 20, 'ngotrungchien232@gmail.com'));
students.push(new Student(2, 21, 'sinhvien2@gmail.com'));
students.push(new Student(3, 19, 'sinhvien3@gmail.com'));
// duyet mang va in thong tin 
students.forEach(student => {
    alert(student.getInfo());
});
