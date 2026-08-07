// =======================================
// ShopEasy - Sistema de Login e Registro
// =======================================

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const registroForm = document.getElementById("registro-form");
  const forgotPasswordForm = document.getElementById("forgot-password-form");
  const cartCountElement = document.getElementById("cart-count");

  // ========================
  // GESTÃO DE UTILIZADORES (localStorage)
  // ========================
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // ========================
  // ATUALIZAR CONTADOR DO CARRINHO
  // ========================
  function updateCartCount() {
    cartCountElement.textContent = cart.length;
  }

  // ========================
  // VALIDAÇÃO DE EMAIL
  // ========================
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // ========================
  // VALIDAÇÃO DE SENHA
  // ========================
  function isValidPassword(password) {
    // Mínimo 8 caracteres, pelo menos uma maiúscula, uma minúscula e um número
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return passwordRegex.test(password);
  }

  // ========================
  // VALIDAÇÃO DE NOME
  // ========================
  function isValidName(name) {
    return name.trim().length >= 3;
  }

  // ========================
  // LIMPAR MENSAGENS DE ERRO
  // ========================
  function clearErrors(formId) {
    document.querySelectorAll(`#${formId} .error-message`).forEach(el => {
      el.textContent = "";
    });
  }

  // ========================
  // MOSTRAR ERRO
  // ========================
  function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
      errorElement.textContent = message;
      const input = document.getElementById(elementId.replace("-error", ""));
      if (input) {
        input.classList.add("error");
      }
    }
  }

  // ========================
  // REMOVER ERRO
  // ========================
  function removeError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
      errorElement.textContent = "";
      const input = document.getElementById(elementId.replace("-error", ""));
      if (input) {
        input.classList.remove("error");
      }
    }
  }

  // ========================
  // TOGGLE DE VISIBILIDADE DE SENHA
  // ========================
  window.togglePassword = function(inputId) {
    const input = document.getElementById(inputId);
    if (input.type === "password") {
      input.type = "text";
    } else {
      input.type = "password";
    }
  };

  // ========================
  // SWITCH ENTRE ABAS
  // ========================
  window.switchTab = function(tabName) {
    // Remover classe active de todos os formulários
    document.querySelectorAll(".login-form").forEach(form => {
      form.classList.remove("active");
    });

    // Remover classe active de todos os botões
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    // Adicionar classe active ao formulário selecionado
    const form = document.getElementById(tabName + "-form");
    if (form) {
      form.classList.add("active");
      clearErrors(tabName + "-form");
    }

    // Adicionar classe active ao botão selecionado
    event.target.classList.add("active");
  };

  // ========================
  // MOSTRAR FORMULÁRIO DE RECUPERAÇÃO
  // ========================
  window.showForgotPassword = function() {
    document.querySelectorAll(".login-form").forEach(form => {
      form.classList.remove("active");
    });
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.classList.remove("active");
    });
    forgotPasswordForm.classList.add("active");
  };

  // ========================
  // HANDLE LOGIN
  // ========================
  window.handleLogin = function(event) {
    event.preventDefault();
    clearErrors("login-form");

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const rememberMe = document.getElementById("remember-me").checked;

    let hasError = false;

    // Validar email
    if (!email) {
      showError("login-email-error", "Email é obrigatório");
      hasError = true;
    } else if (!isValidEmail(email)) {
      showError("login-email-error", "Email inválido");
      hasError = true;
    } else {
      removeError("login-email-error");
    }

    // Validar senha
    if (!password) {
      showError("login-password-error", "Senha é obrigatória");
      hasError = true;
    } else {
      removeError("login-password-error");
    }

    if (hasError) return;

    // Procurar utilizador
    const user = users.find(u => u.email === email);

    if (!user) {
      showError("login-email-error", "Email não encontrado");
      return;
    }

    // Verificar senha (em produção, seria hash)
    if (user.password !== password) {
      showError("login-password-error", "Senha incorreta");
      return;
    }

    // Login bem-sucedido
    currentUser = {
      id: user.id,
      nome: user.nome,
      email: user.email
    };

    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    if (rememberMe) {
      localStorage.setItem("rememberMe", JSON.stringify(currentUser));
    }

    showToast(`✅ Bem-vindo, ${user.nome}!`);

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  };

  // ========================
  // HANDLE REGISTRO
  // ========================
  window.handleRegister = function(event) {
    event.preventDefault();
    clearErrors("registro-form");

    const nome = document.getElementById("registro-nome").value.trim();
    const email = document.getElementById("registro-email").value.trim();
    const password = document.getElementById("registro-password").value;
    const confirmPassword = document.getElementById("registro-confirm-password").value;
    const telefone = document.getElementById("registro-telefone").value.trim();
    const termsAgree = document.getElementById("terms-agree").checked;

    let hasError = false;

    // Validar nome
    if (!nome) {
      showError("registro-nome-error", "Nome é obrigatório");
      hasError = true;
    } else if (!isValidName(nome)) {
      showError("registro-nome-error", "Nome deve ter pelo menos 3 caracteres");
      hasError = true;
    } else {
      removeError("registro-nome-error");
    }

    // Validar email
    if (!email) {
      showError("registro-email-error", "Email é obrigatório");
      hasError = true;
    } else if (!isValidEmail(email)) {
      showError("registro-email-error", "Email inválido");
      hasError = true;
    } else if (users.find(u => u.email === email)) {
      showError("registro-email-error", "Email já registado");
      hasError = true;
    } else {
      removeError("registro-email-error");
    }

    // Validar senha
    if (!password) {
      showError("registro-password-error", "Senha é obrigatória");
      hasError = true;
    } else if (!isValidPassword(password)) {
      showError("registro-password-error", "Senha fraca. Use maiúsculas, minúsculas e números");
      hasError = true;
    } else {
      removeError("registro-password-error");
    }

    // Validar confirmação de senha
    if (!confirmPassword) {
      showError("registro-confirm-password-error", "Confirmação é obrigatória");
      hasError = true;
    } else if (password !== confirmPassword) {
      showError("registro-confirm-password-error", "Senhas não coincidem");
      hasError = true;
    } else {
      removeError("registro-confirm-password-error");
    }

    // Validar termos
    if (!termsAgree) {
      showToast("❌ Você deve concordar com os termos de serviço");
      hasError = true;
    }

    if (hasError) return;

    // Criar novo utilizador
    const newUser = {
      id: Date.now(),
      nome: nome,
      email: email,
      password: password,
      telefone: telefone,
      newsletter: document.getElementById("newsletter").checked,
      dataCriacao: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // Login automático
    currentUser = {
      id: newUser.id,
      nome: newUser.nome,
      email: newUser.email
    };
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    showToast(`✅ Conta criada com sucesso! Bem-vindo, ${nome}!`);

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  };

  // ========================
  // HANDLE RECUPERAÇÃO DE SENHA
  // ========================
  window.handleForgotPassword = function(event) {
    event.preventDefault();
    clearErrors("forgot-password-form");

    const email = document.getElementById("forgot-email").value.trim();

    if (!email) {
      showError("forgot-email-error", "Email é obrigatório");
      return;
    }

    if (!isValidEmail(email)) {
      showError("forgot-email-error", "Email inválido");
      return;
    }

    const user = users.find(u => u.email === email);

    if (!user) {
      // Não revelar se o email existe ou não (segurança)
      showToast("✅ Se o email existir, você receberá um link de recuperação");
      return;
    }

    // Simular envio de email
    showToast("✅ Link de recuperação enviado para seu email!");

    setTimeout(() => {
      switchTab("login");
    }, 1500);
  };

  // ========================
  // MODAIS
  // ========================
  window.showTerms = function() {
    document.getElementById("terms-modal").classList.add("active");
  };

  window.showPrivacy = function() {
    document.getElementById("privacy-modal").classList.add("active");
  };

  window.closeModal = function(modalId) {
    document.getElementById(modalId).classList.remove("active");
  };

  // Fechar modal ao clicar fora
  window.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal")) {
      e.target.classList.remove("active");
    }
  });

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
  // VALIDAÇÃO EM TEMPO REAL
  // ========================
  document.getElementById("login-email")?.addEventListener("blur", function() {
    if (this.value && !isValidEmail(this.value)) {
      showError("login-email-error", "Email inválido");
    } else {
      removeError("login-email-error");
    }
  });

  document.getElementById("registro-email")?.addEventListener("blur", function() {
    if (this.value && !isValidEmail(this.value)) {
      showError("registro-email-error", "Email inválido");
    } else if (users.find(u => u.email === this.value)) {
      showError("registro-email-error", "Email já registado");
    } else {
      removeError("registro-email-error");
    }
  });

  document.getElementById("registro-password")?.addEventListener("blur", function() {
    if (this.value && !isValidPassword(this.value)) {
      showError("registro-password-error", "Senha fraca");
    } else {
      removeError("registro-password-error");
    }
  });

  document.getElementById("registro-confirm-password")?.addEventListener("blur", function() {
    const password = document.getElementById("registro-password").value;
    if (this.value && password !== this.value) {
      showError("registro-confirm-password-error", "Senhas não coincidem");
    } else {
      removeError("registro-confirm-password-error");
    }
  });

  // ========================
  // INICIALIZAÇÃO
  // ========================
  updateCartCount();

  // Verificar se há utilizador lembrado
  const rememberMe = JSON.parse(localStorage.getItem("rememberMe"));
  if (rememberMe && !currentUser) {
    currentUser = rememberMe;
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  }

  // Adicionar dados de teste (remover em produção)
  if (users.length === 0) {
    users.push({
      id: 1,
      nome: "João Silva",
      email: "joao@example.com",
      password: "Teste123",
      telefone: "+351 91 234 5678",
      newsletter: true,
      dataCriacao: new Date().toISOString()
    });
    localStorage.setItem("users", JSON.stringify(users));
  }
});

