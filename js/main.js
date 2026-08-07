// =======================================
// ShopEasy - Sistema de Produtos e Carrinho
// =======================================

document.addEventListener("DOMContentLoaded", () => {
  const productGrid = document.getElementById("products-grid");
  const searchInput = document.getElementById("search");
  const categoryFilter = document.getElementById("category-filter");
  const cartCountElement = document.getElementById("cart-count");
  const loginLink = document.getElementById("login-link");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // ========================
  // PRODUTOS (simulação de banco)
  // ========================
  const products = [
    {
      id: 1,
      title: "O Pequeno Príncipe",
      category: "Literatura",
      price: 39.90,
      image: "https://picsum.photos/200/250?1",
      rating: 5
    },
    {
      id: 2,
      title: "Pai Rico, Pai Pobre",
      category: "Finanças",
      price: 49.90,
      image: "https://picsum.photos/200/250?2",
      rating: 4
    },
    {
      id: 3,
      title: "O Poder do Hábito",
      category: "Autoajuda",
      price: 59.90,
      image: "https://picsum.photos/200/250?3",
      rating: 5
    },
    {
      id: 4,
      title: "A Sutil Arte de Ligar o F*da-se",
      category: "Autoajuda",
      price: 64.90,
      image: "https://picsum.photos/200/250?4",
      rating: 4
    }
  ];

  // ========================
  // ESTADOS DO SITE
  // ========================

  function updateHeader() {
    if (currentUser) {
      loginLink.textContent = `Olá, ${currentUser.nome.split(" ")[0]}`;
      loginLink.href = "javascript:void(0)";
      loginLink.addEventListener("click", logout);
    } else {
      loginLink.textContent = "Login";
      loginLink.href = "login.html";
      loginLink.removeEventListener("click", logout);
    }
  }

  function logout() {
    localStorage.removeItem("currentUser");
    showToast("👋 Sessão encerrada.");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  }

  // ========================
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  // Atualizar contador do carrinho
  function updateCartCount() {
    cartCountElement.textContent = cart.length;
  }

  // ========================
  // FUNÇÕES DE RENDERIZAÇÃO
  // ========================
  function renderProducts(list) {
    productGrid.innerHTML = "";

    if (list.length === 0) {
      productGrid.innerHTML = `<p class="loading">Nenhum produto encontrado 😕</p>`;
      return;
    }

    list.forEach(prod => {
      const isFavorite = favorites.includes(prod.id);
      const card = document.createElement("div");
      card.classList.add("product-card");
      card.innerHTML = `
        <img src="${prod.image}" alt="${prod.title}">
        <h3>${prod.title}</h3>
        <p>${prod.category}</p>
        <strong>R$ ${prod.price.toFixed(2)}</strong>
        <div class="rating">${renderStars(prod.rating)}</div>
        <div class="actions">
          <button class="btn-secondary add-cart" data-id="${prod.id}" onclick="viewProduct(${prod.id})">👁️ Ver Detalhes</button>
          <button class="fav-btn ${isFavorite ? "active" : ""}" data-id="${prod.id}">
            ${isFavorite ? "❤️" : "🤍"}
          </button>
        </div>
      `;
      productGrid.appendChild(card);
    });

    addFavoriteEvents();
  }

  // Renderiza estrelas de avaliação
  function renderStars(rating) {
    let stars = "";
    for (let i = 1; i <= 5; i++) {
      stars += i <= rating ? "⭐" : "☆";
    }
    return stars;
  }

  // ========================
  // FILTROS E BUSCA
  // ========================
  function filterProducts() {
    const text = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const filtered = products.filter(p =>
      p.title.toLowerCase().includes(text) &&
      (category === "" || p.category === category)
    );
    renderProducts(filtered);
  }

  searchInput.addEventListener("input", filterProducts);
  categoryFilter.addEventListener("change", filterProducts);

  // ========================
  // VER DETALHES DO PRODUTO
  // ========================
  window.viewProduct = function(id) {
    window.location.href = `produto.html?id=${id}`;
  };

  // ========================
  // CARRINHO DE COMPRAS
  // ========================
  function addCartEvents() {
    // Os botões agora redirecionam para a página de detalhes
    // Não é necessário adicionar event listeners aqui
  }

  // ========================
  // FAVORITOS (WISHLIST)
  // ========================
  function addFavoriteEvents() {
    document.querySelectorAll(".fav-btn").forEach(btn => {
      btn.addEventListener("click", e => {
        const id = parseInt(e.target.dataset.id);
        if (favorites.includes(id)) {
          favorites = favorites.filter(fid => fid !== id);
          e.target.textContent = "🤍";
          e.target.classList.remove("active");
          showToast("💔 Removido dos favoritos");
        } else {
          favorites.push(id);
          e.target.textContent = "❤️";
          e.target.classList.add("active");
          showToast("❤️ Adicionado aos favoritos!");
        }
        localStorage.setItem("favorites", JSON.stringify(favorites));
      });
    });
  }

  // ========================
  // TOAST DE NOTIFICAÇÃO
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
  updateCartCount();
  updateHeader();
  renderProducts(products);
});

