import Book from "./Book.js";

class EBook extends Book {
  fileSizeMB;

  constructor(title, fileSizeMB) {
    super(title);
    this.fileSizeMB = fileSizeMB;
  }

  download() {
    console.log(`Downloading "${this.title}" (${this.fileSizeMB}MB)`);
  }

  borrow() {
    super.borrow();
    console.log(`"${this.title}" can also be downloaded`);
  }
}

export default EBook;
