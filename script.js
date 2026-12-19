const bars = document.getElementById("bars");
    const nav = document.getElementById("navMenu");

    bars.addEventListener("click", () => {
      nav.classList.toggle("hidden");
    });