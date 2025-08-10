class Book {

    private id: number;
    title: string;
    author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }


    getId(): number {
        return this.id;
    }


    setInfo(title: string, author: string) {
        this.title = title;
        this.author = author;
    }
}

class Library {
    books: Book[] = [];

    addBook(book: Book) {
        this.books.push(book);
    }


    editBookById(id: number, newTitle: string, newAuthor: string) {
        for (let book of this.books) {
            if (book.getId() === id) {
                book.setInfo(newTitle, newAuthor);
                console.log(`Đã sửa thông tin sách có id = ${id}`);
                return;
            }
        }
        console.log(`Không tìm thấy sách với id = ${id}`);
    }

    showBooks() {
        console.log("Danh sách sách:");
        for (let book of this.books) {
            console.log(`ID: ${book.getId()} | Tên: ${book.title} | Tác giả: ${book.author}`);
        }
    }
}


let library = new Library();
library.addBook(new Book(1, "Dế mèn phiêu lưu ký", "Tô Hoài"));
library.addBook(new Book(2, "Lão Hạc", "Nam Cao"));


library.editBookById(1, "Dế mèn phiêu lưu ký - Bản mới", "Tô Hoài");


library.showBooks();
