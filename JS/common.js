document.addEventListener("DOMContentLoaded",() =>{
    const Hamburger = document.getElementById("hamburger");
    const navigationBar = document.getElementById("NavigationBar");

    if (Hamburger && navigationBar)
    {
        Hamburger.addEventListener("click",()=>{
            navigationBar.classList.toggle("active");
        })
    }
});