// Make navbar change on scroll
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('mainNavbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

{
    let copyrightDate = new Date();
    let copyrightYear = copyrightDate.getFullYear();
    document.getElementById('copyrightDate').innerHTML = copyrightYear;
}



// // Parallax Tilt Effect
// const heroImage = document.querySelector(".hero-image");

// heroImage.addEventListener("mousemove", (e) => {
//     const rect = heroImage.getBoundingClientRect();
//     const x = e.clientX - rect.left; // mouse X inside element
//     const y = e.clientY - rect.top;  // mouse Y inside element

//     const rotateX = ((y - rect.height / 2) / rect.height) * -10;
//     const rotateY = ((x - rect.width / 2) / rect.width) * 10;

//     heroImage.style.setProperty("--rotateX", rotateX + "deg");
//     heroImage.style.setProperty("--rotateY", rotateY + "deg");

//     heroImage.classList.add("tilt");
// });

// heroImage.addEventListener("mouseleave", () => {
//     heroImage.classList.remove("tilt");
//     heroImage.style.setProperty("--rotateX", "0deg");
//     heroImage.style.setProperty("--rotateY", "0deg");
// });
