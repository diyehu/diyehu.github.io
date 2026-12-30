(() => {
  const viewer = document.querySelector("dialog");
  if (!viewer.showModal) return;
  const get = id => document.getElementById(id);
  const frame = get("frame");
  let card, total, number, start;

  function show(n) {
    number = (n + total - 1) % total + 1;
    get("counter").textContent = number + " / " + total;
    const photo = new Image();
    photo.alt = get("city").textContent + " · " + number;
    photo.onerror = () => {
      if (frame.contains(photo)) frame.textContent = "Photo unavailable";
    };
    frame.replaceChildren(photo);
    photo.src = card.getAttribute("href").replace(/-01\.jpg$/, "-" + String(number).padStart(2,"0") + ".jpg");
  }
  for (const link of document.querySelectorAll(".gallery a")) {
    link.setAttribute("aria-haspopup","dialog");
    link.addEventListener("click", e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      card = link;
      total = Math.max(1, Number(card.dataset.count) || 1);
      get("city").textContent = card.querySelector("span").textContent;
      get("intro").textContent = card.dataset.intro || "";
      get("intro").scrollTop = 0;
      get("prev").hidden = get("next").hidden = total === 1;
      show(1);
      viewer.showModal();
      document.documentElement.classList.add("viewing");
    });
  }
  get("prev").onclick = () => show(number - 1);
  get("next").onclick = () => show(number + 1);
  get("close").onclick = () => viewer.close();
  viewer.onclick = e => {
    if (e.target === viewer || e.target === frame) viewer.close();
  };
  viewer.onclose = () => {
    start = null;
    document.documentElement.classList.remove("viewing");
    frame.replaceChildren();
    card.focus({preventScroll:true});
  };
  viewer.onkeydown = e => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      show(number + (e.key === "ArrowLeft" ? -1 : 1));
    }
  };
  frame.ontouchstart = e => { start = e.touches.length === 1 ? e.touches[0] : null; };
  frame.ontouchcancel = () => { start = null; };
  frame.ontouchend = e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(number + (dx < 0 ? 1 : -1));
  };
})();
/* Photography watermark */
(() => {
  const frame = document.getElementById("frame");
  if (!frame) return;

  const watermark = document.createElement("div");
  watermark.textContent = "© Die Hu";

  Object.assign(watermark.style, {
    position: "absolute",
    color: "rgba(255, 255, 255, 0.65)",
    fontFamily: "Montserrat, Arial, sans-serif",
    fontSize: "clamp(12px, 1.2vw, 18px)",
    fontWeight: "400",
    letterSpacing: "1px",
    textShadow: "0 1px 3px rgba(0,0,0,0.45)",
    pointerEvents: "none",
    userSelect: "none",
    zIndex: "10"
  });

  const viewer = document.querySelector("dialog");
  viewer.appendChild(watermark);

  function updateWatermark() {
    const img = frame.querySelector("img");

    if (!img || !img.naturalWidth) {
      watermark.style.display = "none";
      return;
    }

    const rect = img.getBoundingClientRect();
    const parent = viewer.getBoundingClientRect();

    const scale = Math.min(
      rect.width / img.naturalWidth,
      rect.height / img.naturalHeight
    );

    const width = img.naturalWidth * scale;
    const height = img.naturalHeight * scale;

    watermark.style.display = "block";
    watermark.style.left =
      rect.left - parent.left +
      (rect.width + width) / 2 - 18 + "px";

    watermark.style.top =
      rect.top - parent.top +
      (rect.height + height) / 2 - 14 + "px";

    watermark.style.transform = "translate(-100%, -100%)";
  }

  const observer = new MutationObserver(() => {
    const img = frame.querySelector("img");

    if (img) {
      img.draggable = false;
      img.addEventListener("load", updateWatermark);
    }

    updateWatermark();
  });

  observer.observe(frame, { childList: true });

  window.addEventListener("resize", updateWatermark);

  frame.addEventListener("contextmenu", e => {
    e.preventDefault();
  });
})();
