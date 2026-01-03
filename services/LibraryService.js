class LibraryService {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
  }

  listBooks() {
    return this.books.map((book) => ({
      title: book.title,
      status: book.getStatus(),
    }));
  }
}

export default LibraryService;
