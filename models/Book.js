class Book {
  title;
  #isBorrowed;

  constructor(title) {
    this.title = title;
    this.#isBorrowed = false;
  }

  borrow() {
    if (this.#isBorrowed) {
      return `${this.title} is already borrowed`;
    }
    this.#isBorrowed = true;
    this.#logStatus();
  }

  returnBook() {
    if (!this.#isBorrowed) {
      return `${this.title} is already available`;
    }
    this.#isBorrowed = false;
    this.#logStatus();
  }

  getStatus() {
    return this.#isBorrowed ? "borrowed" : "available";
  }

  #logStatus() {
    console.log(`${this.title} is now ${this.getStatus()}`);
  }
}

export default Book;
