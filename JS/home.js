document.addEventListener("DOMContentLoaded", ()=>{
    const Quotes = [
        {
            text:"Reading a one great novel is like Opening a window to a new world.",
            author:"Unknown",
        },
        {
            text:"A reader lives a thousand lives before he dies.",
            author:"George R.R Martin",
        },
        {
            text:"Books are a uniquely portable magic.",
            author:"Stephen King"
        },
        {
            text:"So many books, so little time.",
            author:"Frank Zappa"
        }
    ];

    const quote = document.getElementById("Quote");
    const author = document.getElementById("Author");
    
    function updateQuote() {
    const RandomQuote = Quotes[Math.floor(Math.random() * Quotes.length)];
    quote.textContent = `"${RandomQuote.text}"`;
    author.textContent = `— ${RandomQuote.author}`;
}


if (quote && author) {
    updateQuote();                 
    setInterval(updateQuote, 4000); 
}



    const authors = [
        {
            Name:"George Orwell",
            Description:"Author of  Animal Farm (1945) and Nineteen Eighty-Four (1949), famous for their political allegory and dystopian themes."
        },
        {
            Name:"J.K Rowling",
            Description:"Author of the Harry potter series book."
        },
        {
            Name:"Stephen King",
            Description:"An Author who has written over 60 best-selling books, primarily in the horror, supernatural, and suspense genres."
        }
    ];

    const FeaturedContent = document.getElementById("FeaturedContent");

    if (FeaturedContent)
    {
        const author = authors[Math.floor(Math.random()*authors.length)];
        FeaturedContent.innerHTML = `
          <strong>${author.Name}</strong>
          <p>${author.Description}</p>
        `;
    }

    const NewsLetterSubscriptionForm = document.getElementById("NewsletterSubscription");
    const NewsLetterEmail = document.getElementById("NewsletterEmail");
    const LocalStorage = document.getElementById("localStorage");
    
    if (NewsLetterSubscriptionForm && NewsLetterEmail && LocalStorage)
    {
        NewsLetterSubscriptionForm.addEventListener("submit",(e)=>{
            e.preventDefault();

            const Email = NewsLetterEmail.value.trim();

            if (Email==="") 
            {
                return;
            }

            localStorage.setItem("newsletterEmail",Email);
            LocalStorage.textContent = "✅ Thank you for subscribing!";
            NewsLetterEmail.value = "";
        });

        const SavedEmails = localStorage.getItem("newsletterEmail");
        if (SavedEmails)
        {
            LocalStorage.textContent = `📩 Subscribed as ${SavedEmails}`;
        }
    }
});