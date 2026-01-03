class LibraryController {
  constructor(libraryService) {
    this.libraryService = libraryService;
  }

  addBook(book) {
    this.libraryService.addBook(book);
  }

  listBooks() {
    return this.libraryService.listBooks();
  }
}

export default LibraryController;
