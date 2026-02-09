document.addEventListener("DOMContentLoaded",()=>{
    const TrackerForm = document.getElementById("TrackerForm");
    const TotalPages = document.getElementById("TotalPages");
    const PagesRead = document.getElementById("PagesRead");
    const ReadingSpeed = document.getElementById("ReadingSpeed");

    const ProgressBar = document.getElementById("ProgressBar");
    const PercentageTime = document.getElementById("PercentageTime");
    const EstimatedTime = document.getElementById("EstimatedTime");
    const LocalStorage = document.getElementById("localStorage");

    const SavingProgress = document.getElementById("SavingProgress");


    function CalculateProgress()
    {
        const totalPages = Number(TotalPages.value);
        const pagesRead = Number(PagesRead.value);
        const speed = Number(ReadingSpeed.value);
        
        if (PagesRead>totalPages)
        {
            alert("Pages read cannot exceeded the total pages in the book!");
            return;
        }

        const PercentageValue = Math.round((pagesRead/totalPages)*100);
        const RemainingPages = totalPages - pagesRead;
        const EstimatedHours = (RemainingPages/speed).toFixed(1);
        
        ProgressBar.style.width = `${PercentageValue}%`;
        PercentageTime.textContent = `${PercentageValue}%`;
        EstimatedTime.textContent = `Estimated time to finish the book:${EstimatedHours} hours`;
    }

    function SaveProgress()
    {
        const ProgressData = {
            totalPages : TotalPages.value,
            pagesRead : PagesRead.value,
            readingSpeed : ReadingSpeed.value
        };

        localStorage.setItem("ReadingProgress",JSON.stringify(ProgressData));
        LocalStorage.textContent = "💾 Progress saved successfully!";
    }

    function LoadProgress()
    {
        const saved = localStorage.getItem("ReadingProgress");
        if (!saved) return;

        const data = JSON.parse(saved);

        TotalPages.value = data.totalPages;
        PagesRead.value = data.pagesRead;
        ReadingSpeed.value = data.readingSpeed;

        CalculateProgress();
        LocalStorage.textContent = "📖 saved progress";
    }

    TrackerForm.addEventListener("submit",(e) => {
        e.preventDefault();
        CalculateProgress();
    });

    SavingProgress.addEventListener("click",SaveProgress);

    LoadProgress();
});