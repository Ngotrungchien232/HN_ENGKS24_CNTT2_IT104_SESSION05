"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    title;
    author;
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    getInfo() {
        return `${this.title} - ${this.author}`;
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        console.log("📚 Danh sách sách trong thư viện:");
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.getInfo()}`);
        });
    }
}
const book1 = new Book("de men", "to hoai");
const book2 = new Book("nha gia kim", "khong biet");
const book3 = new Book("conan", "khong biet");
const book4 = new Book("doraemon", "khong ro");
const book5 = new Book("hoc ", "hoc");
const myLibrary = new Library();
// them sach
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);
// goi ham xem sach 
myLibrary.showBooks();
