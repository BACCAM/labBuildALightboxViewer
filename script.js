const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.querySelector(".lightbox");
const closeBtn = document.getElementById("close-btn");

function handleDisplayLightbox(item) {
  const lightboxImage = document.getElementById("lightbox-image");
  let sourceFullSize = item.src.replace("-thumbnail", "");

  lightboxImage.setAttribute("src", sourceFullSize);
  lightbox.style.display = "flex";
  
}

function handleCloseLightbox () {
  lightbox.style.display = "none";
}

galleryItems.forEach(item => item.addEventListener("click", () => handleDisplayLightbox(item)));
closeBtn.addEventListener("click", () => handleCloseLightbox());
lightbox.addEventListener("click", () => handleCloseLightbox());