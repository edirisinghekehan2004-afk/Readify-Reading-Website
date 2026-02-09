document.addEventListener("DOMContentLoaded",() => {
    const PlayButton = document.getElementById("PlaySounds");
    const StopButton = document.getElementById("StopSounds");
    const AudioSounds = document.getElementById("CozySounds");
    const CompletedBookSet = document.getElementById("CompletedBooks");

    PlayButton.addEventListener("click",() => {
        AudioSounds.play();
    });

    StopButton.addEventListener("click", () => {
        AudioSounds.pause();
        AudioSounds.currentTime = 0;
    });

    function LoadCompletedBooks()
    {
        const Completed = JSON.parse(localStorage.getItem("completedBooks")) || [];
        CompletedBookSet.innerHTML = "";

        if (Completed.Length === 0)
        {
            CompletedBookSet.innerHTML = "<li>No completed books yet.</li>";
            return;
        }

        Completed.forEach(book => {
            const List = document.createElement("li");
            List.textContent = book;
            CompletedBookSet.appendChild(List);
        });
    }

    LoadCompletedBooks();
});