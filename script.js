window.addEventListener("load", function () {
    const track = document.querySelector(".portfolio-track");
    const slides = document.querySelectorAll(".portfolio-slide");
    const slide = document.getElementById("project-2");

    function updateActiveSlide() {
        const center = track.getBoundingClientRect().left
            + track.clientWidth / 2;

        let closest = null;
        let minDistance = Infinity;

        slides.forEach(function (item) {
            const rect = item.getBoundingClientRect();
            const distance = Math.abs(
                rect.left + rect.width / 2 - center
            );

            if (distance < minDistance) {
                minDistance = distance;
                closest = item;
            }
        });

        slides.forEach(function (item) {
            item.classList.toggle("active", item === closest);
        });

        document.querySelectorAll(".slider-navigation a").forEach(function (dot) {
            dot.classList.toggle(
                "active",
                dot.getAttribute("href") === "#" + closest.id
            );
        });
    }

    track.scrollTo({
        left: slide.offsetLeft - track.offsetLeft
            - (track.clientWidth - slide.clientWidth) / 2,
        behavior: "instant"
    });

    updateActiveSlide();

    track.addEventListener("scroll", updateActiveSlide);
    window.addEventListener("resize", updateActiveSlide);
});