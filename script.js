// =========================================
// AMBIKA MATA TEMPLE
// JAVASCRIPT
// =========================================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");


// =========================================
// MOBILE MENU
// =========================================

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", () => {

        navbar.classList.toggle("show");

        if (navbar.classList.contains("show")) {
            menuBtn.textContent = "✕";
        } else {
            menuBtn.textContent = "☰";
        }

    });

}


// =========================================
// CLOSE MOBILE MENU AFTER CLICK
// =========================================

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("show");

        menuBtn.textContent = "☰";

    });

});


// =========================================
// ACTIVE NAVIGATION ON SCROLL
// =========================================

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {
            link.classList.add("active");
        }

    });

});

// ================= GALLERY LIGHTBOX =================

const galleryItems = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentImage = 0;

const galleryImages = Array.from(galleryItems);

function showImage(index) {

    currentImage = index;

    lightboxImage.src = galleryImages[currentImage].src;
    lightboxImage.alt = galleryImages[currentImage].alt;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";
}


// Open image
galleryImages.forEach((image, index) => {

    image.addEventListener("click", () => {
        showImage(index);
    });

});


// Close
lightboxClose.addEventListener("click", () => {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

});


// Previous
lightboxPrev.addEventListener("click", () => {

    currentImage--;

    if (currentImage < 0) {
        currentImage = galleryImages.length - 1;
    }

    showImage(currentImage);

});


// Next
lightboxNext.addEventListener("click", () => {

    currentImage++;

    if (currentImage >= galleryImages.length) {
        currentImage = 0;
    }

    showImage(currentImage);

});


// Close by clicking background
lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.classList.remove("active");

        document.body.style.overflow = "";

    }

});


// Keyboard controls
document.addEventListener("keydown", (e) => {

    if (!lightbox.classList.contains("active")) return;

    if (e.key === "Escape") {
        lightboxClose.click();
    }

    if (e.key === "ArrowLeft") {
        lightboxPrev.click();
    }

    if (e.key === "ArrowRight") {
        lightboxNext.click();
    }

});

function showMorePhotos() {

    const hiddenPhotos =
        document.querySelectorAll(".hidden-gallery");

    const button =
        document.getElementById("morePhotosBtn");

    hiddenPhotos.forEach(function(photo) {
        photo.classList.add("show-gallery");
    });

    button.innerHTML = 'Show Less <span>⬆️</span>';

    button.onclick = function() {
        hideMorePhotos();
    };
}


function hideMorePhotos() {

    const hiddenPhotos =
        document.querySelectorAll(".hidden-gallery");

    const button =
        document.getElementById("morePhotosBtn");

    hiddenPhotos.forEach(function(photo) {
        photo.classList.remove("show-gallery");
    });

    button.innerHTML = 'More Photos <span>➡️</span>';

    button.onclick = function() {
        showMorePhotos();
    };
}

function toggleHistoryInfo(id) {

    const selectedInfo = document.getElementById(id);
    const allInfo = document.querySelectorAll(".history-detail");

    // Close all other information
    allInfo.forEach(function(info) {

        if (info.id !== id) {
            info.classList.remove("active");
        }

    });

    // Toggle selected information
    selectedInfo.classList.toggle("active");
}
function toggleMoreHistory(event, id, button) {

    event.stopPropagation();

    const content = document.getElementById(id);

    content.classList.toggle("active");

    if (content.classList.contains("active")) {
        button.textContent = "कमी वाचा......";
    } else {
        button.textContent = "अधिक वाचा......";
    }

}
