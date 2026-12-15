const folderName = "smartphones";

// 1. Récupérer l'identifiant dans l'URL
const params = new URLSearchParams(document.location.search);
const productId = params.get("id");

fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  const products = data.products;

  // 2. Trouver le produit correspondant (l'id de l'URL est un texte, on le convertit en nombre)
  const product = products.find(p => p.id === Number(productId));

  if (product) {
    displayProduct(product);
  } else {
    document.querySelector(".product-layout").innerHTML = "<p>Produit introuvable.</p>";
  }
});

// 3. Remplacer les informations dans la page
function displayProduct(product) {
  const price = product.price.toFixed(2).replace(".", ",");
  const rating = String(product.rating).replace(".", ",");

  // Titre de l'onglet et du fil d'Ariane
  document.title = product.title + " — La Toile";
  document.querySelector("[aria-current='page']").textContent = product.title;

  // Infos principales
  document.querySelector(".product-brand").textContent = product.brand;
  document.querySelector("#product-title").textContent = product.title;
  document.querySelector(".product-price").innerHTML = price + "&nbsp;€";
  document.querySelector(".product-short-description").textContent = product.description;
  document.querySelector(".product-reference").textContent = "Référence produit : " + product.id;

  // Image principale
  const mainImage = document.querySelector(".product-main-image img");
  mainImage.src = product.images[0];
  mainImage.alt = product.title + ", vue principale";

  // Miniatures
  const thumbnails = document.querySelector(".product-thumbnails");
  thumbnails.innerHTML = "";
  product.images.forEach((image, index) => {
    const img = document.createElement("img");
    img.src = image;
    img.alt = product.title + ", vue " + (index + 1);

    // Un clic sur une miniature change l'image principale
    img.addEventListener("click", () => {
      mainImage.src = image;
    });

    thumbnails.appendChild(img);
  });

  // Note : 5 étoiles, pleines ou vides
  const stars = document.querySelector(".rating-stars");
  stars.innerHTML = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.round(product.rating)) {
      stars.innerHTML += '<i class="fa-solid fa-star"></i>';
    } else {
      stars.innerHTML += '<i class="fa-regular fa-star"></i>';
    }
  }
  const ratingBlock = document.querySelector(".product-rating");
  ratingBlock.setAttribute("aria-label", "Note : " + rating + " sur 5");
  ratingBlock.querySelector("span:last-child").textContent = rating + " / 5";

  // Stock
  const availability = document.querySelector(".product-availability");
  const quantityInput = document.querySelector("#quantity");
  const addButton = document.querySelector(".product-add-button");

  if (product.stock > 0) {
    availability.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — ' + product.stock + " disponibles";
    quantityInput.max = product.stock;
  } else {
    availability.innerHTML = '<i class="fa-solid fa-circle-xmark" aria-hidden="true"></i> Rupture de stock';
    quantityInput.disabled = true;
    addButton.disabled = true;
  }
}
