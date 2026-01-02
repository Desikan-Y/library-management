let books = [];

function addBook() {
    let id = document.getElementById("bookId").value;
    let title = document.getElementById("title").value;
    let author = document.getElementById("author").value;

    if (id === "" || title === "" || author === "") {
        alert("All fields are required");
        return;
    }

    for (let b of books) {
        if (b.id === id) {
            alert("Book ID already exists");
            return;
        }
    }

    books.push({ id, title, author });
    renderBooks();
    clearInputs();
}

function renderBooks() {
    let list = document.getElementById("bookList");
    list.innerHTML = "";

    for (let i = 0; i < books.length; i++) {
        let li = document.createElement("li");
        li.innerText =
            books[i].id + " - " +
            books[i].title + " (" +
            books[i].author + ")";

        let btn = document.createElement("button");
        btn.innerText = "Remove";
        btn.onclick = function () {
            books.splice(i, 1);
            renderBooks();
        };

        li.appendChild(btn);
        list.appendChild(li);
    }

    document.getElementById("count").innerText =
        "Total Books: " + books.length;
}

function clearInputs() {
    document.getElementById("bookId").value = "";
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
}
