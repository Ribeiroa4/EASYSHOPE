// =======================================
// ShopEasy - Página do Carrinho
// =======================================

document.addEventListener("DOMContentLoaded", () => {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartCountElement = document.getElementById("cart-count");
  const subtotalElement = document.getElementById("subtotal");
  const shippingElement = document.getElementById("shipping");
  const discountElement = document.getElementById("discount");
  const discountRow = document.getElementById("discount-row");
  const totalElement = document.getElementById("total");
  const applyCouponBtn = document.getElementById("apply-coupon");
  const couponInput = document.getElementById("coupon-input");
  const checkoutBtn = document.querySelector(".btn-checkout");

  // ========================
  // PRODUTOS (mesma lista da página principal)
  // ========================
  const allProducts = [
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
  // ESTADOS
  // ========================
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let appliedDiscount = 0;
  const SHIPPING_COST = 10.00;
  const COUPON_CODES = {
    "DESCONTO10": 0.10,
    "DESCONTO20": 0.20,
    "FRETE": "free"
  };

  // ========================
  // RENDERIZAR CARRINHO
  // ========================
  function renderCart() {
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="empty-cart">
          <h2>Carrinho Vazio 😢</h2>
          <p>Você ainda não adicionou nenhum produto ao carrinho.</p>
          <a href="index.html" class="btn-continue">Voltar às Compras</a>
        </div>
      `;
      cartCountElement.textContent = "0";
      updateTotals();
      return;
    }

    cart.forEach((item, index) => {
      const product = allProducts.find(p => p.id === item.id);
      if (!product) return;

      const itemTotal = product.price * item.qty;
      const cartItem = document.createElement("div");
      cartItem.classList.add("cart-item");
      cartItem.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="cart-item-image">
        <div class="cart-item-details">
          <h3>${product.title}</h3>
          <p>${product.category}</p>
          <div class="cart-item-price">R$ ${product.price.toFixed(2)}</div>
        </div>
        <div class="cart-item-quantity">
          <button onclick="decreaseQty(${index})">-</button>
          <input type="number" value="${item.qty}" min="1" onchange="updateQty(${index}, this.value)">
          <button onclick="increaseQty(${index})">+</button>
        </div>
        <div style="text-align: right;">
          <div style="font-weight: 600; margin-bottom: 10px;">R$ ${itemTotal.toFixed(2)}</div>
          <button class="cart-item-remove" onclick="removeFromCart(${index})">Remover</button>
        </div>
      `;
      cartItemsContainer.appendChild(cartItem);
    });

    cartCountElement.textContent = cart.length;
    updateTotals();
  }

  // ========================
  // FUNÇÕES DE QUANTIDADE
  // ========================
  window.increaseQty = function(index) {
    cart[index].qty += 1;
    saveCart();
    renderCart();
  };

  window.decreaseQty = function(index) {
    if (cart[index].qty > 1) {
      cart[index].qty -= 1;
    } else {
      removeFromCart(index);
      return;
    }
    saveCart();
    renderCart();
  };

  window.updateQty = function(index, value) {
    const qty = parseInt(value) || 1;
    if (qty < 1) {
      removeFromCart(index);
      return;
    }
    cart[index].qty = qty;
    saveCart();
    renderCart();
  };

  window.removeFromCart = function(index) {
    const product = allProducts.find(p => p.id === cart[index].id);
    cart.splice(index, 1);
    saveCart();
    showToast(`${product.title} removido do carrinho`);
    renderCart();
  };

  // ========================
  // CÁLCULO DE TOTAIS
  // ========================
  function updateTotals() {
    let subtotal = 0;
    cart.forEach(item => {
      const product = allProducts.find(p => p.id === item.id);
      if (product) {
        subtotal += product.price * item.qty;
      }
    });

    let shipping = SHIPPING_COST;
    let discount = 0;

    // Aplicar desconto se houver cupom
    if (appliedDiscount > 0) {
      if (appliedDiscount === "free") {
        shipping = 0;
      } else {
        discount = subtotal * appliedDiscount;
      }
    }

    const total = subtotal + shipping - discount;

    subtotalElement.textContent = `R$ ${subtotal.toFixed(2)}`;
    shippingElement.textContent = shipping === 0 ? "Grátis" : `R$ ${shipping.toFixed(2)}`;
    totalElement.textContent = `R$ ${total.toFixed(2)}`;

    if (discount > 0) {
      discountRow.style.display = "flex";
      discountElement.textContent = `-R$ ${discount.toFixed(2)}`;
    } else {
      discountRow.style.display = "none";
    }
  }

  // ========================
  // CUPONS DE DESCONTO
  // ========================
  applyCouponBtn.addEventListener("click", () => {
    const code = couponInput.value.toUpperCase().trim();

    if (!code) {
      showToast("Por favor, insira um código de cupom");
      return;
    }

    if (COUPON_CODES[code]) {
      appliedDiscount = COUPON_CODES[code];
      couponInput.value = "";
      couponInput.disabled = true;
      applyCouponBtn.disabled = true;
      applyCouponBtn.textContent = "✓ Cupom Aplicado";

      if (appliedDiscount === "free") {
        showToast("🎉 Frete grátis aplicado!");
      } else {
        showToast(`🎉 Desconto de ${(appliedDiscount * 100).toFixed(0)}% aplicado!`);
      }

      updateTotals();
    } else {
      showToast("❌ Cupom inválido");
    }
  });

  // ========================
  // CHECKOUT
  // ========================
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Seu carrinho está vazio");
      return;
    }
    showToast("🎉 Redirecionando para checkout...");
    setTimeout(() => {
      alert("Funcionalidade de checkout ainda em desenvolvimento.\n\nCupons de teste: DESCONTO10, DESCONTO20, FRETE");
    }, 1000);
  });

  // ========================
  // SALVAR CARRINHO
  // ========================
  function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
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
  renderCart();
});

