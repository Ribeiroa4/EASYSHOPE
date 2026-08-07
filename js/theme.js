// =======================================
// ShopEasy - Tema e Personalização de Cores
// =======================================

document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const colorPicker = document.getElementById("color-picker");
  const root = document.documentElement;

  // ========================
  // TEMA CLARO/ESCURO
  // ========================

  // Carregar tema armazenado
  const savedTheme = localStorage.getItem("theme") || "light";
  const savedColor = localStorage.getItem("primaryColor") || "#007BFF";

  // Aplicar tema e cor ao carregar
  applyTheme(savedTheme);
  applyColor(savedColor);
  colorPicker.value = savedColor;

  // Alternar tema
  themeToggle.addEventListener("click", () => {
    const currentTheme = localStorage.getItem("theme") || "light";
    const newTheme = currentTheme === "light" ? "dark" : "light";
    localStorage.setItem("theme", newTheme);
    applyTheme(newTheme);
  });

  // Mudar cor
  colorPicker.addEventListener("input", (e) => {
    const color = e.target.value;
    localStorage.setItem("primaryColor", color);
    applyColor(color);
  });

  // ========================
  // FUNÇÕES DE TEMA
  // ========================

  function applyTheme(theme) {
    if (theme === "dark") {
      document.body.classList.add("dark-mode");
      themeToggle.textContent = "☀️";
    } else {
      document.body.classList.remove("dark-mode");
      themeToggle.textContent = "🌙";
    }
  }

  function applyColor(color) {
    // Converter hex para RGB
    const rgb = hexToRgb(color);
    
    // Aplicar cor primária
    root.style.setProperty("--primary-color", color);
    root.style.setProperty("--primary-rgb", `${rgb.r}, ${rgb.g}, ${rgb.b}`);

    // Atualizar elementos que usam a cor primária
    updateColorElements(color);
  }

  function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 123, b: 255 };
  }

  function updateColorElements(color) {
    // Atualizar botões e links
    const style = document.createElement("style");
    style.id = "dynamic-colors";
    
    // Remover estilo anterior se existir
    const oldStyle = document.getElementById("dynamic-colors");
    if (oldStyle) oldStyle.remove();

    style.textContent = `
      :root {
        --primary-color: ${color};
      }

      .logo {
        color: ${color};
      }

      .nav-link:hover {
        color: ${color};
      }

      .btn-search {
        background: ${color};
      }

      .btn-search:hover {
        background: ${darkenColor(color, 20)};
      }

      .product-card button {
        background: ${color};
      }

      .product-card button:hover {
        background: ${darkenColor(color, 20)};
      }

      .product-card strong {
        color: ${color};
      }

      #toast {
        background: ${color};
      }

      .toast {
        background: ${color};
      }
    `;

    document.head.appendChild(style);
  }

  function darkenColor(color, percent) {
    const rgb = hexToRgb(color);
    const factor = 1 - (percent / 100);
    const r = Math.round(rgb.r * factor);
    const g = Math.round(rgb.g * factor);
    const b = Math.round(rgb.b * factor);
    return `rgb(${r}, ${g}, ${b})`;
  }
});

