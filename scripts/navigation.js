function enableSmoothScroll () {
    const nameHeading = document.querySelector("h1");
    const learnBtn = document.querySelector(".btn");

    nameHeading.innerHTML = `Hi, I'm <span>Arpan Kumar 👋</span>`;

    learnBtn.addEventListener("click", () => {
     window.scrollTo({
        top: document.querySelector("#projects").offsetTop,
        behavior: "smooth"
     });
    });
    const navLinks = document.querySelectorAll("nav a");
    navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const id = link.getAttribute("href");
        document.querySelector(id).scrollIntoView({ behavior: "smooth" });
      });
    });
};

export default enableSmoothScroll;