const imageDialog = document.querySelector(".image-dialog");
const dialogPreview = imageDialog.querySelector(".image-dialog-preview");
const closeButton = imageDialog.querySelector(".image-dialog-close");
const productImages = document.querySelectorAll(".product-image");

function openImage(image) {
  dialogPreview.src = image.currentSrc || image.src;
  dialogPreview.alt = image.alt;
  imageDialog.showModal();
}

productImages.forEach((image) => {
  image.addEventListener("click", () => openImage(image));
  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openImage(image);
    }
  });
});

closeButton.addEventListener("click", () => imageDialog.close());

imageDialog.addEventListener("click", (event) => {
  if (event.target === imageDialog) {
    imageDialog.close();
  }
});