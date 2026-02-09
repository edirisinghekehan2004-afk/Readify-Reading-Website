document.addEventListener("DOMContentLoaded", () => {
    const BookContainer = document.getElementById("BookCard");
    const SearchInput = document.getElementById("SearchBooks");
    const GenreSelect = document.getElementById("genre");

    const Modal = document.getElementById("modal");
    const ModalContent = document.getElementById("ModalArea");
    const CloseModalBtn = document.getElementById("HiddenModal");

    function LoadGenres() {
        const genres = ["AllGenre", ...new Set(books.map(book => book.genre))];

        genres.forEach(genre => {
            const option = document.createElement("option");
            option.value = genre;
            option.textContent = genre === "AllGenre" ? "All Genres" : genre;
            GenreSelect.appendChild(option);
        });
    }

    function DisplayBooks(list) {
        BookContainer.innerHTML = "";

        if (list.length === 0) {
            BookContainer.innerHTML = "<p>No books found.</p>";
            return;
        }

        list.forEach(book => {
            const card = document.createElement("div");
            card.classList.add("book");

            card.innerHTML = `
                <h3>${book.title}</h3>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>Genre:</strong> ${book.genre}</p>
            `;

            card.addEventListener("click", () => OpenModal(book));
            BookContainer.appendChild(card);
        });
    }

    function FilterBooks() {
        const text = SearchInput.value.toLowerCase();
        const genre = GenreSelect.value;

        const filtered = books.filter(book => {
            const matchesText =
                book.title.toLowerCase().includes(text) ||
                book.author.toLowerCase().includes(text);

            const matchesGenre =
                genre === "AllGenre" || book.genre === genre;

            return matchesText && matchesGenre;
        });

        DisplayBooks(filtered);
    }

    function OpenModal(book) {
        ModalContent.innerHTML = `
            <h2>${book.title}</h2>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Genre:</strong> ${book.genre}</p>
            <p>${book.description}</p>
        `;

        Modal.classList.remove("hidden-modal");
        Modal.classList.add("modal-visible");
    }

    function closeModal() {
        Modal.classList.remove("modal-visible");
        Modal.classList.add("hidden-modal");
    }

    CloseModalBtn.addEventListener("click", closeModal);
    Modal.addEventListener("click", e => {
        if (e.target === Modal) closeModal();
    });

    SearchInput.addEventListener("input", FilterBooks);
    GenreSelect.addEventListener("change", FilterBooks);

    LoadGenres();
    DisplayBooks(books);
});
