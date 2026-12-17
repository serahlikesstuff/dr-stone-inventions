document.addEventListener("DOMContentLoaded", () => {

  const sd = document.querySelector(".sd");
  const triggerPoint = sd.offsetTop;
  const myTopButton = document.getElementById("myTop");

  window.addEventListener("scroll", () => {
    sd.classList.toggle("stuck", window.scrollY >= triggerPoint);
  });


  const dots = document.querySelectorAll(".dot");
  const HEADER_OFFSET = 200;

  dots.forEach(dot => {
    dot.addEventListener("click", () => {
      const target = document.querySelector(dot.dataset.target);
      if (!target) return;

      dots.forEach(d => d.classList.remove("active"));

      const y =
        target.getBoundingClientRect().top +
        window.scrollY -
        HEADER_OFFSET;

      window.scrollTo({ top: y, behavior: "smooth" });
      dot.classList.add("active");
    });
  });

});

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".myBtn").forEach(btn => {
    const item = btn.closest(".item");
    const modal = item.querySelector(".modal");
    const closeBtn = modal.querySelector(".close");

    btn.addEventListener("click", () => {
      modal.classList.add("show");
    });

    closeBtn.addEventListener("click", () => {
      modal.classList.remove("show");
    });
  });

  // one global click handler
  window.addEventListener("click", e => {
    if (e.target.classList.contains("modal")) {
      e.target.classList.remove("show");
    }
  });
});
ScrollReveal({
  distance: '40px',
  duration: 800,
  easing: 'ease-out',
  origin: 'bottom',
  reset: false
});


ScrollReveal().reveal('.over', {
  origin: 'left',
  interval: 100
});

ScrollReveal().reveal('.logo', {
  origin: 'right',
  interval: 120
});





ScrollReveal().reveal('.quote', {
  origin: 'bottom',
  distance: '60px'
});
ScrollReveal().reveal('.dot', {
  scale: 0.8,
  interval: 80
});

document.addEventListener("DOMContentLoaded", () => {
  const myTopButton = document.getElementById("myTop");

  myTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 2000, behavior: "smooth" });
  });
});




