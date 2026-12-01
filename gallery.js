window.addEventListener("DOMContentLoaded", function () {
    const track = document.getElementById("galleryTrack");
    const slides = track.querySelectorAll("img");
    const previous = document.getElementById("galleryPrev");
    const next = document.getElementById("galleryNext");
    const pager = document.getElementById("galleryPager");
    let page = 0;

    function showPage() {
        const visible = window.innerWidth >= 768 ? 3 : 1;
        const pages = Math.ceil(slides.length / visible);
        if (page >= pages) {
            page = pages - 1;
        }
        const firstSlide = Math.min(page * visible, slides.length - visible);
        const slideWidth = track.parentElement.clientWidth / visible;
        track.style.transform = "translateX(-" + (firstSlide * slideWidth) + "px)";
        pager.textContent = "Страница " + (page + 1) + " из " + pages;
        previous.disabled = page === 0;
        next.disabled = page === pages - 1;
    }

    previous.addEventListener("click", function () {
        page -= 1;
        showPage();
    });
    next.addEventListener("click", function () {
        page += 1;
        showPage();
    });
    window.addEventListener("resize", showPage);
    showPage();
});
