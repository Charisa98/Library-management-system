import Book from "./models/Book.js";
import EBook from "./models/EBook.js";
import Magazine from "./models/Magazine.js";
import LibraryService from "./services/LibraryService.js";
import LibraryController from "./controllers/LibraryController.js";
import DateUtils from "./utils/DateUtils.js";

// Dependency Injection
const libraryService = new LibraryService();
const libraryController = new LibraryController(libraryService);

// Create books
const book1 = new Book("Harry Potter");
const ebook1 = new EBook("JavaScript Guide", 5);
const magazine1 = new Magazine("Tech Weekly", 42);

// Add books to library
libraryController.addBook(book1);
libraryController.addBook(ebook1);
libraryController.addBook(magazine1);

// Operations
book1.borrow();
ebook1.borrow();
ebook1.download();
magazine1.readIssue();

// Display library state
console.log("Library Books:", libraryController.listBooks());

// Static utility usage
console.log("Today:", DateUtils.formatDate(new Date()));
