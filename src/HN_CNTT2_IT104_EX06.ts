class Book {
    private title: string;
    private author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    public getInfo(): string {
        return `${this.title} - ${this.author}`;
    }
}

class Library {

    private books: Book[] = [];


    public addBook(book: Book): void {
        this.books.push(book);
    }

 
    public showBooks(): void {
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
