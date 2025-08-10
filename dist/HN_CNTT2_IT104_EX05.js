"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getWidth() {
        return this.width;
    }
    getHeight() {
        return this.height;
    }
    setWidth(width) {
        this.width = width;
    }
    setHeight(height) {
        this.height = height;
    }
    //diện tích
    getArea() {
        return this.width * this.height;
    }
    // chu vi
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}
// Khởi tạo đối tượng
let rect = new Rectangle(5, 3);
alert("Chiều rộng: " + rect.getWidth() +
    " | Chiều dài: " + rect.getHeight() +
    " | Chu vi: " + rect.getPerimeter() +
    " | Diện tích: " + rect.getArea());
// Cập nhật kích thước
rect.setWidth(10);
rect.setHeight(6);
alert("Chiều rộng: " + rect.getWidth() +
    " | Chiều dài: " + rect.getHeight() +
    " | Chu vi: " + rect.getPerimeter() +
    " | Diện tích: " + rect.getArea());
