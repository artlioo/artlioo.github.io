
const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

// Update Locomotive Scroll after the page and images load
function updateScroll() {
    scroll.update();
}

window.addEventListener("load", function () {
    updateScroll();

    setTimeout(function () {
        updateScroll();
    }, 1000);
});

// Update when Page 4 images finish loading
document.querySelectorAll("#page4 img").forEach(function (img) {
    if (img.complete) {
        updateScroll();
    } else {
        img.addEventListener("load", updateScroll);
        img.addEventListener("error", updateScroll);
    }
});

// Page 3 image hover animation
function page4Animation() {
    var elemC = document.querySelector("#elem-container");
    var fixed = document.querySelector("#fixed-image");

    if (!elemC || !fixed) return;

    elemC.addEventListener("mouseenter", function () {
        fixed.style.display = "block";
    });

    elemC.addEventListener("mouseleave", function () {
        fixed.style.display = "none";
    });

    var elems = document.querySelectorAll(".elem");

    elems.forEach(function (e) {
        e.addEventListener("mouseenter", function () {
            var image = e.getAttribute("data-image");
            fixed.style.backgroundImage = `url(${image})`;
        });
    });
}

// Mobile menu animation
function menuAnimation() {
    var menu = document.querySelector("nav h3");
    var full = document.querySelector("#full-scr");
    var navimg = document.querySelector("nav img");

    if (!menu || !full || !navimg) return;

    var flag = 0;

    menu.addEventListener("click", function () {
        if (flag === 0) {
            full.style.top = "0";
            navimg.style.opacity = 0;
            flag = 1;
        } else {
            full.style.top = "-100%";
            navimg.style.opacity = 1;
            flag = 0;
        }
    });
}

// Loader animation
function loaderAnimation() {
    var loader = document.querySelector("#loader");

    if (!loader) return;

    setTimeout(function () {
        loader.style.top = "-100%";
    }, 4200);
}

page4Animation();
menuAnimation();
loaderAnimation();
