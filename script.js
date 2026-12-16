const categoryFolder = "smartphones";
let productList;
let favorites = []; 
fetch(`data/${categoryFolder}/products.json`)
  .then(response => response.json())
  .then(jsonData => {
    console.log(jsonData);
    productList = jsonData.products;

    function buildProductCard(item) {

      let formattedPrice = item.price.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
      let formattedRating = item.rating.toLocaleString("fr-FR");
      let favoriteClass = favorites.includes(item.id) ? " is-favorite" : "";

      return `
        <article class="product-card${favoriteClass}" data-id="${item.id}">
          <a href="product.html?id=${item.id}" class="product-link">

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
      if (items.length === 0) {
        productsContainer.innerHTML = "<p>Aucun smartphone ne correspond à votre recherche.</p>";
        return;
      }

      productsContainer.innerHTML = items.map(item => buildProductCard(item)).join("");

      setupFavoriteButtons();
    }

    function setupFavoriteButtons() {

      const favButtons = document.querySelectorAll(".favorite-button");

      favButtons.forEach(btn => {

        btn.addEventListener("click", () => {

          const productCard = btn.closest(".product-card");
          const id = Number(productCard.dataset.id);

          productCard.classList.toggle("is-favorite");

          if (favorites.includes(id)) {
            favorites = favorites.filter(favId => favId !== id);
          } else {
            favorites.push(id);
          }
        });
      });
    }

   

    const sortSelect = document.querySelector("#sort-products");
    const brandRadios = document.querySelectorAll("input[name='brand']");
    const maxPriceInput = document.querySelector("#max-price");
    const maxPriceHint = document.querySelector("#max-price-hint");
    const searchInput = document.querySelector("#search-products");
    const searchButton = document.querySelector("#search-button");

    function normalize(text) {
      return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    function updateProducts() {
      const selectedBrand = document.querySelector("input[name='brand']:checked").value;
      const maxPrice = Number(maxPriceInput.value);
      const search = normalize(searchInput.value.trim());

      let result = productList.filter(product => {
        const matchBrand = selectedBrand === "" || product.brand === selectedBrand;
        const matchPrice = product.price <= maxPrice;
        const matchSearch = normalize(product.title).includes(search);
        return matchBrand && matchPrice && matchSearch;
      });

      if (sortSelect.value === "price-ascending") {
        result.sort((a, b) => a.price - b.price);
      } else if (sortSelect.value === "price-descending") {
        result.sort((a, b) => b.price - a.price);
      } else if (sortSelect.value === "rating-ascending") {
        result.sort((a, b) => a.rating - b.rating);
      } else if (sortSelect.value === "rating-descending") {
        result.sort((a, b) => b.rating - a.rating);
      } else if (sortSelect.value === "alphabetical") {
        result.sort((a, b) => a.title.localeCompare(b.title, "fr"));
      }

      renderProducts(result);
    }

    sortSelect.addEventListener("change", updateProducts);

    brandRadios.forEach(radio => {
      radio.addEventListener("change", updateProducts);
    });

    maxPriceInput.addEventListener("input", () => {
      maxPriceHint.textContent = `(${Number(maxPriceInput.value).toLocaleString("fr-FR")} €)`;
      updateProducts();
    });

    searchInput.addEventListener("input", updateProducts);
    searchButton.addEventListener("click", updateProducts);

    renderProducts(productList);
  });
