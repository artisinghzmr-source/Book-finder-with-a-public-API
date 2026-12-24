
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const bookContainer = document.getElementById("bookContainer");
const message = document.getElementById("message");

async function searchBooks() {

    const query = searchInput.value.trim();

    if (query === "") {
        message.textContent = "Please enter a book name!";
        bookContainer.innerHTML = "";
        return;
    }

    message.textContent = "Searching books...";
    bookContainer.innerHTML = "";

    try {

        const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&fields=key,title,author_name,first_publish_year,cover_i&limit=20`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to fetch books");
        }

        const data = await response.json();

        bookContainer.innerHTML = "";

        if (data.docs.length === 0) {
            message.textContent = "No books found!";
            return;
        }

        message.textContent = `${data.docs.length} books found!`;

        data.docs.forEach(book => {

            const cover = book.cover_i
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : "https://placehold.co/140x200?text=No+Cover";

            const author = book.author_name
                ? book.author_name.join(", ")
                : "Unknown Author";

            const year = book.first_publish_year || "Not available";

            const card = document.createElement("div");
            card.className = "book-card";

            const img = document.createElement("img");
            img.src = cover;
            img.alt = book.title || "Book cover";

            const title = document.createElement("h3");
            title.textContent = book.title || "Untitled";

            const authorText = document.createElement("p");
            authorText.textContent = "Author: " + author;

            const yearText = document.createElement("p");
            yearText.textContent = "Published: " + year;

            const link = document.createElement("a");
            link.href = `https://openlibrary.org${book.key}`;
            link.textContent = "View Book";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.append(img, title, authorText, yearText, link);
            bookContainer.appendChild(card);

        });

    } catch (error) {
        message.textContent = "Something went wrong. Please try again!";
        console.error(error);
    }
}

searchBtn.addEventListener("click", searchBooks);

searchInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchBooks();
    }
});
