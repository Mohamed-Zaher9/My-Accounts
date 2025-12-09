function copyLink(link) {
  navigator.clipboard.writeText(link);

  const toast = document.createElement("div");
  toast.innerText = `Link copied ✅\n${link}`;
  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.left = "50%";
  toast.style.transform = "translateX(-50%)";
  toast.style.background = "var(--accent)";
  toast.style.color = "#001";
  toast.style.padding = "10px 18px";
  toast.style.borderRadius = "8px";
  toast.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";
  toast.style.zIndex = 1000;
  toast.style.opacity = 0;
  toast.style.transition = "opacity 0.4s";

  document.body.appendChild(toast);
  setTimeout(() => (toast.style.opacity = 1), 10);
  setTimeout(() => {
    toast.style.opacity = 0;
    setTimeout(() => document.body.removeChild(toast), 400);
  }, 1500);
}

function showQR(id) {
  const img = document.getElementById(id);
  if (img.classList.contains("show")) {
    img.classList.remove("show");
  } else {
    img.classList.add("show");
  }
}

window.addEventListener("load", () => {
  document.querySelectorAll(".link-card").forEach((card, index) => {
    const qrImg = card.querySelector(".qr-img");
    const link = card.querySelector(".link-info").href;
    if (qrImg && link) {
      qrImg.src = generateQR(link);
      qrImg.dataset.shown = "0"; // جاهز للتبديل
    }
  });
});

function generateQR(text) {
  return (
    "https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=" +
    encodeURIComponent(text)
  );
}

const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  document.querySelectorAll(".link-card").forEach((card) => {
    const linkText = card.querySelector(".link-name").innerText.toLowerCase();
    card.style.display = linkText.includes(value) ? "flex" : "none";
  });
});
