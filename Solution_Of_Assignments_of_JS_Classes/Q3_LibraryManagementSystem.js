class Book {
    constructor(title, author, ISBN, isIssued = false) {
        this.title = title;
        this.author = author;
        this.ISBN = ISBN;
        this.isIssued = isIssued;
    }

    issueBook() {
        if (!this.isIssued) {
            this.isIssued = true;
            return true;
        }
        return false;
    }

    returnBook() {
        if (this.isIssued) {
            this.isIssued = false;
            return true;
        }
        return false;
    }
}

const books = [
    new Book("JavaScript Essentials", "John Mark", "101"),
    new Book("Data Structures", "M. Sharma", "102"),
    new Book("Web Development", "A. Verma", "103"),
    new Book("Python Basics", "K. Singh", "104")
];

const availableBooks = books.filter(b => !b.isIssued);
console.log("Available Books:");
availableBooks.forEach(b => console.log(`${b.title} - ${b.ISBN}`));

function issueByISBN(code) {
    const book = books.find(b => b.ISBN === code);
    if (book && book.issueBook()) {
        console.log(`Issued: ${book.title}`);
    } else {
        console.log("Book not available or already issued");
    }
}

issueByISBN("102");
