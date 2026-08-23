const myLibrary = [];
const newBookBtn = document.querySelector("#newBook");
const bookDialog = document.querySelector("#book-dialog");
const bookForm = document.querySelector("#book-form");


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

function Book(title, pages,author) {
    this.title = title;
    this.pages = pages;
    this.author = author;
}


function addToLibrary(title, pages, author) {
    const book = new Book(title, pages, author);
     book.id = crypto.randomUUID();
    myLibrary.push(book);
    
    

}



function displayBooks(){
    const library = document.querySelector(".library");
    library.innerHTML = "";

    myLibrary.forEach(book => {
        const bookCard = document.createElement("div")
        bookCard.classList.add("book_card");
        bookCard.textContent = `${book.title} by ${book.author} - ${book.pages} pages`
        library.appendChild(bookCard);
    })
}

addToLibrary("The Hobbit", 320, "J.R.R. Tolkien");
addToLibrary("1Q84", 928, "Haruki Murakami");
addToLibrary("Harry Potter", 309, "J.K. Rowling");
displayBooks();

