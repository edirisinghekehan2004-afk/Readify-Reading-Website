document.addEventListener("DOMContentLoaded", () => {

    /* ===== FEEDBACK FORM ===== */
    const FeedbackForm = document.getElementById("FeedbackForm");
    const FullName = document.getElementById("FullName");
    const UserEmail = document.getElementById("UserEmail");
    const FeedbackMessage = document.getElementById("FeedbackMessage");
    const ConfirmationMessage = document.getElementById("ConfirmationMessage");

    if (FeedbackForm) {
        FeedbackForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const feedback = {
                name: FullName.value.trim(),
                email: UserEmail.value.trim(),
                message: FeedbackMessage.value.trim(),
                date: new Date().toLocaleString()
            };

            const feedbackList =
                JSON.parse(localStorage.getItem("Feedbacks")) || [];

            feedbackList.push(feedback);
            localStorage.setItem("Feedbacks", JSON.stringify(feedbackList));

            ConfirmationMessage.textContent =
                "✅ Thank you! Your feedback has been successfully submitted.";

            FeedbackForm.reset();
        });
    }

    /* ===== FAQ ACCORDION ===== */
    const Questions = document.querySelectorAll(".Question-Activate");

    Questions.forEach(button => {
        button.addEventListener("click", () => {
            const answer = button.nextElementSibling;
            answer.classList.toggle("Open");
        });
    });

    /* ===== HAMBURGER MENU ===== */
    const Hamburger = document.getElementById("hamburger");
    const NavigationBar = document.getElementById("NavigationBar");

    if (Hamburger && NavigationBar) {
        Hamburger.addEventListener("click", () => {
            NavigationBar.classList.toggle("active");
        });
    }

});
