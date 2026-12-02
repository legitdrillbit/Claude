/*
  One-photo-at-a-time viewer for the project pages.
  Click the right half of the photo (or "next") to go forward,
  the left half (or "previous") to go back. Arrow keys work too.
  The photo number is kept in the address (e.g. nova.html#3) so a link opens on that photo.
*/
{
  const viewer = document.querySelector(".viewer");
  const stage = viewer && viewer.querySelector(".stage");
  const photos = stage ? Array.from(stage.querySelectorAll("img")) : [];

  if (photos.length) {
    const count = viewer.querySelector(".count");
    let current = 0;

    const show = (i) => {
      current = (i + photos.length) % photos.length;
      photos.forEach((img, n) => { img.hidden = n !== current; });
      if (count) count.textContent = (current + 1) + " / " + photos.length;
      try { history.replaceState(null, "", "#" + (current + 1)); } catch (err) { /* address bar not writable here */ }
    };

    const fromHash = () => {
      const n = parseInt(location.hash.slice(1), 10);
      return n >= 1 && n <= photos.length ? n - 1 : 0;
    };

    viewer.querySelector(".prev").addEventListener("click", () => show(current - 1));
    viewer.querySelector(".next").addEventListener("click", () => show(current + 1));

    stage.addEventListener("click", (e) => {
      const box = stage.getBoundingClientRect();
      show(e.clientX < box.left + box.width / 2 ? current - 1 : current + 1);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });

    window.addEventListener("hashchange", () => show(fromHash()));

    viewer.classList.add("ready");
    show(fromHash());
  }
}
