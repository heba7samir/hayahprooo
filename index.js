const landing = document.querySelector(".landing");
const left = document.querySelector(".left");
const right = document.querySelector(".right");

let imageIndex = 0;
let imageContainer = [
    { urlImage: "Black-Friday-WEB-DESKTOP-3200X1600-2_d8d63751-395b-42c4-ba35-c95666710723.webp" },
    { urlImage: "Black-Friday-WEB-DESKTOP-3200X1600_934196f4-5521-450f-a0bd-e6501365dd0f.webp" },
];

let nextSlider = () => {
    imageIndex++;
    if (imageIndex > imageContainer.length - 1) {
        imageIndex = 0;
    }
    landing.style.backgroundImage = `url(img/${imageContainer[imageIndex].urlImage})`;
};

let preSlider = () => {
    imageIndex--;
    if (imageIndex < 0) {
        imageIndex = imageContainer.length - 1;
    }
    landing.style.backgroundImage = `url(img/${imageContainer[imageIndex].urlImage})`;
};

left.addEventListener("click", nextSlider);
right.addEventListener("click", preSlider);
/* Toggle-menu*/

const menu__bar = document.querySelector(" .menuuu");
const menu__toggle = document.querySelector(" .toggle");
const menu__list = document.querySelector(".header .list");
menu__bar.addEventListener("click", function () {
    menu__list.classList.add("active");
    menu__bar.classList.add("active");
    menu__toggle.classList.add("active");

});
menu__toggle.addEventListener("click", function () {
    menu__list.classList.remove("active");
    menu__bar.classList.remove("active");
    menu__toggle.classList.remove("active");
});