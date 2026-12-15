const categoryFolder = "smartphones";
let productList;

fetch(`data/${categoryFolder}/products.json`)
  .then(response => response.json())
  .then(jsonData => {
    console.log(jsonData);
    productList = jsonData.products;

    function buildProductCard(item) {

      let formattedPrice = item.price.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
      let formattedRating = item.rating.toLocaleString("fr-FR");

      return `
        <article class="product-card">
          <a href="product.html" class="product-link">

            <div class="product-image">
              <img src="${item.thumbnail}" alt="${item.title}, vue de face">
            </div>

            <div class="product-info">
              <p class="product-brand">${item.brand}</p>

              <h3>${item.title}</h3>
              <p class="product-description">${item.description}</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${formattedRating}</span>
                <span class="product-stock">${item.stock} en stock</span>
              </div>

              <p class="product-price">${formattedPrice}</p>
            </div>
          </a>

          <div
            class="favorite-button-wrapper hidden">
            <button class="favorite-button" type="button" aria-label="Ajouter ${item.title} aux favoris">
              <i class="fa-regular fa-heart" aria-hidden="true"></i>
              <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
          </div>
        </article>
      `;
    }

    function renderProducts(items) {
      productsContainer.innerHTML = items.map(item => buildProductCard(item)).join("");

      setupFavoriteButtons();
    }

    function setupFavoriteButtons() {

      const favButtons = document.querySelectorAll(".favorite-button");

      favButtons.forEach(btn => {

        btn.addEventListener("click", () => {

          const productCard = btn.closest(".product-card");

          productCard.classList.toggle("is-favorite");
        });
      });
    }


    fetch(`data/${categoryFolder}/products.json`)
      .then(response => response.json())
      .then(jsonData => {
        console.log(jsonData);
        productList = jsonData.products;

        renderProducts(productList);
      });

  });