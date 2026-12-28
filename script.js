const hero = document.querySelector(".hero");
const cubes = document.querySelector(".hero-img");


hero.addEventListener("mousemove", function (event) {
    const x = event.clientX / 100;

    cubes.style.transform = "translateX(" + x + "px)";
});
hero.addEventListener("mouseleave", function () {
    cubes.style.transform = "translateX(0px)";
});