class Rectangle {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }


    public getWidth(): number {
        return this.width;
    }

    public getHeight(): number {
        return this.height;
    }

  
    public setWidth(width: number): void {
        this.width = width;
    }

    public setHeight(height: number): void {
        this.height = height;
    }

    //diện tích
    public getArea(): number {
        return this.width * this.height;
    }

    // chu vi
    public getPerimeter(): number {
        return 2 * (this.width + this.height);
    }
}

// Khởi tạo đối tượng
let rect = new Rectangle(5, 3);


alert(
    "Chiều rộng: " + rect.getWidth() +
    " | Chiều dài: " + rect.getHeight() +
    " | Chu vi: " + rect.getPerimeter() +
    " | Diện tích: " + rect.getArea()
);

// Cập nhật kích thước
rect.setWidth(10);
rect.setHeight(6);


alert(
    "Chiều rộng: " + rect.getWidth() +
    " | Chiều dài: " + rect.getHeight() +
    " | Chu vi: " + rect.getPerimeter() +
    " | Diện tích: " + rect.getArea()
);
