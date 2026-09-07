let myLibrary = [];
const newBookBtn = document.querySelector("#newBook");
const bookDialog = document.querySelector("#book-dialog");
const bookForm = document.querySelector("#book-form");
const removeBtn = document.querySelector("#remove-btn");
const cancelBtn = document.getElementById("cancel");




cancelBtn.addEventListener("click", () => {

    bookDialog.close();
})
newBookBtn.addEventListener("click", () => {
    bookDialog.showModal();
})


bookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.querySelector("#title").value
    const author = document.querySelector("#author").value
    const pages = document.querySelector("#pages").value

    addToLibrary(title, pages, author);

    bookDialog.close();
    bookForm.reset();
    displayBooks();
})

class Book {
    constructor(title, pages,author) {
    this.title = title;
    this.pages = pages;
    this.author = author;
    this.read = false;
    }
    readStatus() {
    this.read = !this.read;

}
}


function addToLibrary(title, pages, author) {
    const book = new Book(title, pages, author);
     book.id = crypto.randomUUID();
    myLibrary.push(book);
    
    

}



function displayBooks() {
    const library = document.querySelector(".library");
    library.innerHTML = "";

    myLibrary.forEach(book => {
        const bookCard = document.createElement("div")
        bookCard.classList.add("book_card");
        bookCard.textContent = `${book.title} by ${book.author} - ${book.pages} pages - ${book.read ? "Read" : "Not read"}`;

        const removeBook = document.createElement("button");
        removeBook.textContent = "Remove book from library";
        removeBook.id = ("remove-btn");

        removeBook.addEventListener("click", () =>{
            myLibrary = myLibrary.filter(item => item.id !== book.id);
            displayBooks();
        });

         const readBook = document.createElement("button");
        readBook.textContent = book.read ? "Mark as unread" : "Mark as read";
        readBook.id = ("read-btn");
        
        readBook.addEventListener("click", () => {
            book.readStatus();
            displayBooks();
        })

        const buttonContainer = document.createElement("div");
        buttonContainer.classList.add("button-container");
        buttonContainer.appendChild(readBook);
        buttonContainer.appendChild(removeBook);

        bookCard.appendChild(buttonContainer);
        library.appendChild(bookCard);
    });
}

addToLibrary("The Hobbit", 320, "J.R.R. Tolkien");
addToLibrary("1Q84", 928, "Haruki Murakami");
addToLibrary("Harry Potter", 309, "J.K. Rowling");
displayBooks();

