// =======================================
// ShopEasy - Página de Detalhes do Produto
// =======================================

document.addEventListener("DOMContentLoaded", () => {
  const productDetailContainer = document.getElementById("product-detail");
  const relatedProductsContainer = document.getElementById("related-products");
  const cartCountElement = document.getElementById("cart-count");
  const breadcrumbTitle = document.getElementById("breadcrumb-title");

  // ========================
  // PRODUTOS (mesma lista)
  // ========================
  const allProducts = [
    {
      id: 1,
      title: "O Pequeno Príncipe",
      category: "Literatura",
      price: 39.90,
      image: "https://picsum.photos/200/250?1",
      rating: 5,
      description: "Um clássico da literatura infantil que encanta leitores de todas as idades. Uma história poética sobre um pequeno príncipe que viaja por diversos planetas.",
      author: "Antoine de Saint-Exupéry",
      pages: 96,
      reviews: 234
    },
    {
      id: 2,
      title: "Pai Rico, Pai Pobre",
      category: "Finanças",
      price: 49.90,
      image: "https://picsum.photos/200/250?2",
      rating: 4,
      description: "Um livro essencial sobre educação financeira que contrasta as filosofias de dois pais: um rico e outro pobre. Aprenda como construir riqueza.",
      author: "Robert T. Kiyosaki",
      pages: 336,
      reviews: 567
    },
    {
      id: 3,
      title: "O Poder do Hábito",
      category: "Autoajuda",
      price: 59.90,
      image: "https://picsum.photos/200/250?3",
      rating: 5,
      description: "Descubra como os hábitos funcionam e como mudá-los para melhorar sua vida pessoal e profissional. Baseado em pesquisas científicas.",
      author: "Charles Duhigg",
      pages: 408,
      reviews: 789
    },
    {
      id: 4,
      title: "A Sutil Arte de Ligar o F*da-se",
      category: "Autoajuda",
      price: 64.90,
      image: "https://picsum.photos/200/250?4",
      rating: 4,
      description: "Uma abordagem descontraída e irreverente sobre como viver uma vida melhor. Um bestseller que questiona os conselhos convencionais.",
      author: "Mark Manson",
      pages: 224,
      reviews: 456
    }
  ];

  // ========================
  // ESTADOS
  // ========================
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  let quantity = 1;

  // Obter ID do produto da URL
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get("id")) || 1;
  const product = allProducts.find(p => p.id === productId);

  // ========================
  // RENDERIZAR DETALHES
  // ========================
  function renderProductDetail() {
    if (!product) {
      productDetailContainer.innerHTML = `<p>Produto não encontrado</p>`;
      return;
    }

    const isFavorite = favorites.includes(product.id);
    const stars = renderStars(product.rating);

    const detailHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.title}">
      </div>
      <div class="product-info">
        <h1>${product.title}</h1>
        <p class="product-category">${product.category}</p>
        <div class="product-rating">
          <span class="stars">${stars}</span>
          <span class="reviews">(${product.reviews} avaliações)</span>
        </div>
        <div class="product-price">R$ ${product.price.toFixed(2)}</div>
        <p class="product-description">${product.description}</p>
        
        <div class="product-specs">
          <h3>Informações do Livro</h3>
          <div class="spec-item">
            <span class="spec-label">Autor:</span>
            <span class="spec-value">${product.author}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Páginas:</span>
            <span class="spec-value">${product.pages}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Categoria:</span>
            <span class="spec-value">${product.category}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Disponibilidade:</span>
            <span class="spec-value">Em Estoque</span>
          </div>
        </div>

        <div class="product-controls">
          <div class="quantity-control">
            <button onclick="decreaseQty()">−</button>
            <input type="number" id="quantity" value="1" min="1">
            <button onclick="increaseQty()">+</button>
          </div>
          <button class="btn-add-cart" onclick="addToCart()">🛒 Adicionar ao Carrinho</button>
          <button class="btn-favorite ${isFavorite ? 'active' : ''}" onclick="toggleFavorite()" title="Adicionar aos favoritos">
            ${isFavorite ? '❤️' : '🤍'}
          </button>
        </div>

        <div class="product-tabs">
          <div class="tabs-header">
            <button class="tab-btn active" onclick="switchTab('descricao')">Descrição</button>
            <button class="tab-btn" onclick="switchTab('avaliacoes')">Avaliações</button>
            <button class="tab-btn" onclick="switchTab('envio')">Envio</button>
          </div>
          <div id="descricao" class="tab-content active">
            <p>${product.description}</p>
            <p>Este é um livro de qualidade superior que oferece uma leitura enriquecedora e inspiradora. Ideal para quem busca conhecimento e entretenimento.</p>
          </div>
          <div id="avaliacoes" class="tab-content">
            <p>⭐⭐⭐⭐⭐ - "Excelente livro! Recomendo muito." - João Silva</p>
            <p>⭐⭐⭐⭐ - "Muito bom, vale a pena ler." - Maria Santos</p>
            <p>⭐⭐⭐⭐⭐ - "Transformou minha vida!" - Pedro Costa</p>
          </div>
          <div id="envio" class="tab-content">
            <p><strong>Frete Grátis</strong> para compras acima de R$ 100</p>
            <p><strong>Entrega:</strong> 5-7 dias úteis</p>
            <p><strong>Devolução:</strong> 30 dias após recebimento</p>
          </div>
        </div>
      </div>
    `;

    productDetailContainer.innerHTML = detailHTML;
    breadcrumbTitle.textContent = product.title;
  }

  // ========================
  // FUNÇÕES AUXILIARES
  // ========================
  function renderStars(rating) {
    let stars = "";
    for (let i = 1; i <= 5; i++) {
      stars += i <= rating ? "⭐" : "☆";
    }
    return stars;
  }

  window.increaseQty = function() {
    const input = document.getElementById("quantity");
    input.value = parseInt(input.value) + 1;
  };

  window.decreaseQty = function() {
    const input = document.getElementById("quantity");
    if (parseInt(input.value) > 1) {
      input.value = parseInt(input.value) - 1;
    }
  };

  window.addToCart = function() {
    const qty = parseInt(document.getElementById("quantity").value);
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ ...product, qty: qty });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    cartCountElement.textContent = cart.length;
    showToast(`✅ ${product.title} adicionado ao carrinho!`);
    document.getElementById("quantity").value = 1;
  };

  window.toggleFavorite = function() {
    const btn = document.querySelector(".btn-favorite");
    if (favorites.includes(product.id)) {
      favorites = favorites.filter(id => id !== product.id);
      btn.textContent = "🤍";
      btn.classList.remove("active");
      showToast("💔 Removido dos favoritos");
    } else {
      favorites.push(product.id);
      btn.textContent = "❤️";
      btn.classList.add("active");
      showToast("❤️ Adicionado aos favoritos!");
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
  };

  window.switchTab = function(tabName) {
    // Remover classe active de todos os botões e conteúdos
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(content => content.classList.remove("active"));

    // Adicionar classe active ao botão e conteúdo clicado
    event.target.classList.add("active");
    document.getElementById(tabName).classList.add("active");
  };

  // ========================
  // PRODUTOS RELACIONADOS
  // ========================
  function renderRelatedProducts() {
    const related = allProducts
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 3);

    relatedProductsContainer.innerHTML = "";
    related.forEach(prod => {
      const isFav = favorites.includes(prod.id);
      const card = document.createElement("div");
      card.classList.add("product-card");
      card.innerHTML = `
        <img src="${prod.image}" alt="${prod.title}">
        <h3>${prod.title}</h3>
        <p>${prod.category}</p>
        <strong>R$ ${prod.price.toFixed(2)}</strong>
        <div class="rating">${renderStars(prod.rating)}</div>
        <div class="actions">
          <button class="btn-secondary add-cart" onclick="addRelatedToCart(${prod.id})">🛒 Adicionar</button>
          <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleRelatedFavorite(${prod.id})">
            ${isFav ? '❤️' : '🤍'}
          </button>
        </div>
      `;
      relatedProductsContainer.appendChild(card);
    });
  }

  window.addRelatedToCart = function(id) {
    const prod = allProducts.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...prod, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    cartCountElement.textContent = cart.length;
    showToast(`✅ ${prod.title} adicionado ao carrinho!`);
  };

  window.toggleRelatedFavorite = function(id) {
    if (favorites.includes(id)) {
      favorites = favorites.filter(fid => fid !== id);
      showToast("💔 Removido dos favoritos");
    } else {
      favorites.push(id);
      showToast("❤️ Adicionado aos favoritos!");
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
    renderRelatedProducts();
  };

  // ========================
  // TOAST
  // ========================
  function showToast(msg) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add("visible"), 50);
    setTimeout(() => {
      toast.classList.remove("visible");
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  // ========================
  // INICIALIZAÇÃO
  // ========================
  cartCountElement.textContent = cart.length;
  renderProductDetail();
  renderRelatedProducts();
});

