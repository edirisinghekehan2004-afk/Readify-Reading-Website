// JS/recommendation.js
document.addEventListener("DOMContentLoaded", () => {
    // Elements
    const SelectGenre = document.getElementById("SelectGenre");
    const SelectLength = document.getElementById("SelectLength");

    const PickButton = document.getElementById("Pick");
    const PickAgain = document.getElementById("PickAgain");
    const SaveReadingList = document.getElementById("SaveRecommendation");

    const BookResult = document.getElementById("BookResult");
    const ReadingList = document.getElementById("ReadingList");

    // Populate genre dropdown dynamically
    function loadGenres() {
        const genres = ["Either", ...new Set(books.map(b => b.genre))];
        genres.forEach(g => {
            const option = document.createElement("option");
            option.value = g;
            option.textContent = g;
            SelectGenre.appendChild(option);
        });
    }

    // Filter books by genre and length
    function filterBooks() {
        const genre = SelectGenre.value;
        const length = SelectLength.value;

        return books.filter(book => {
            const genreMatch = genre === "Either" || book.genre === genre;

            const lengthMatch =
                length === "Either" ||
                (length === "Short" && book.pages < 200) ||
                (length === "Medium" && book.pages >= 200 && book.pages <= 400) ||
                (length === "Long" && book.pages > 400);

            return genreMatch && lengthMatch;
        });
    }

    // Pick a random book
    function pickRandomBook() {
        const filtered = filterBooks();

        if (filtered.length === 0) {
            BookResult.innerHTML = "<p>No books found for this selection.</p>";
            BookResult.classList.remove("Book-Result-Hidden");
            PickAgain.classList.add("Pick-Again-Hidden");
            SaveReadingList.classList.add("Recommendation-List-Hidden");
            return;
        }

        const book = filtered[Math.floor(Math.random() * filtered.length)];

        BookResult.innerHTML = `
            <h3>${book.title}</h3>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>Genre:</strong> ${book.genre}</p>
            <p>${book.description}</p>
        `;

        BookResult.classList.remove("Book-Result-Hidden");
        PickAgain.classList.remove("Pick-Again-Hidden");
        SaveReadingList.classList.remove("Recommendation-List-Hidden");

        SaveReadingList.onclick = () => saveToReadingList(book);
    }

    // Save book to reading list
    function saveToReadingList(book) {
        const list = JSON.parse(localStorage.getItem("myReadingList")) || [];
        if (!list.some(b => b.id === book.id)) {
            list.push(book);
            localStorage.setItem("myReadingList", JSON.stringify(list));
            renderReadingList();
        }
    }

    // Render reading list
    function renderReadingList() {
        const list = JSON.parse(localStorage.getItem("myReadingList")) || [];
        ReadingList.innerHTML = "";
        list.forEach(book => {
            const li = document.createElement("li");
            li.textContent = `${book.title} — ${book.author}`;
            ReadingList.appendChild(li);
        });
    }

    // Event listeners
    PickButton.addEventListener("click", pickRandomBook);
    PickAgain.addEventListener("click", pickRandomBook);

    // Hamburger menu toggle
    const Hamburger = document.getElementById("hamburger");
    const navigationBar = document.getElementById("NavigationBar");

    if (Hamburger && navigationBar) {
        Hamburger.addEventListener("click", () => {
            navigationBar.classList.toggle("active");
        });
    }

    // Initial setup
    loadGenres();
    renderReadingList();
});
