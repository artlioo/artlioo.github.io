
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
// Load images dynamically from GitHub gallery.json
async function loadPage4Gallery() {
    const gallery = document.getElementById("gallery-grid");

    if (!gallery) {
        console.error("Page 4 gallery container not found!");
        return;
    }

    try {
        const response = await fetch(
            "https://artlioo.github.io/gallery.json?t=" + Date.now()
        );

        if (!response.ok) {
            throw new Error("Unable to load gallery.json");
        }

        const images = await response.json();

        gallery.innerHTML = "";

        images.forEach(function (image) {
            const item = document.createElement("div");
            item.className = "gallery-item";

            const img = document.createElement("img");
            img.src = image.src;
            img.alt = image.name || "Artlioo Gallery";
            img.loading = "lazy";

            img.onload = function () {
                scroll.update();
            };

            img.onerror = function () {
                console.error("Image failed to load:", image.src);
            };

            item.appendChild(img);
            gallery.appendChild(item);
        });

        scroll.update();

    } catch (error) {
        console.error("Page 4 Gallery Error:", error);
    }
}

loadPage4Gallery();
page4Animation();
menuAnimation();
loaderAnimation();
