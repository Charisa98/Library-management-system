import Book from "./Book.js";

class Magazine extends Book {
  issueNumber;

  constructor(title, issueNumber) {
    super(title);
    this.issueNumber = issueNumber;
  }

  readIssue() {
    console.log(`Reading ${this.title}, Issue #${this.issueNumber}`);
  }
}

export default Magazine;
