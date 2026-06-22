/* ==================================
   PRODUTOS
================================== */

const products = [
  /* DOCINHOS */

  {
    id: 1,
    name: "Brigadeiro",
    category: "docinho",
    image: "img/tradicional.jpg",
    description: "Brigadeiro tradicional",
    unitPrice: 1.5,
    hundredPrice: 130,
  },

  {
    id: 2,
    name: "Beijinho",
    category: "docinho",
    image: "img/doce.jpg",
    description: "Beijinho tradicional",
    unitPrice: 1.5,
    hundredPrice: 130,
  },

  {
    id: 3,
    name: "Ninho com Nutella",
    category: "docinho",
    image: "img/ninhonutela.jpg",
    description: "Ninho recheado",
    unitPrice: 2,
    hundredPrice: 180,
  },

  /* BOLOS */

  {
    id: 4,
    name: "Bolo de Pote Ninho",
    category: "bolo",
    image: "img/bolopote.jpg",
    description: "Bolo de pote artesanal",
    price: 12,
  },

  {
    id: 5,
    name: "Bolo de Pote Prestígio",
    category: "bolo",
    image: "img/doce.jpg",
    description: "Chocolate e coco",
    price: 12,
  },

  /* COOKIES */

  {
    id: 6,
    name: "Cookie Chocolate",
    category: "cookie",
    image: "img/cookie.jpg",
    description: "Cookie artesanal",
    price: 8,
  },

  {
    id: 7,
    name: "Cookie Nutella",
    category: "cookie",
    image: "img/cookie-nutella.png",
    description: "Cookie recheado",
    price: 10,
  },

  /* PÃES */

  {
    id: 8,
    name: "Pão Tradicional",
    category: "pao",
    image: "img/doce.jpg",
    description: "Fermentação natural",

    sizes: {
      pequeno: 18,
      medio: 28,
      grande: 38,
    },
  },

  {
    id: 9,
    name: "Pão Integral",
    category: "pao",
    image: "img/doce.jpg",
    description: "Integral artesanal",

    sizes: {
      pequeno: 20,
      medio: 30,
      grande: 40,
    },
  },
];

/* ==================================
   VARIÁVEIS GLOBAIS
================================== */

let selectedProduct = null;

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* remove itens inválidos */

cart = cart.filter((item) => item && typeof item.total === "number");

/* ==================================
   FORMATAR MOEDA
================================== */

function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

/* ==================================
   RENDER PRODUTOS
================================== */

function renderProducts() {
  renderCategory("docinho", "docinhosContainer");

  renderCategory("bolo", "bolosContainer");

  renderCategory("cookie", "cookiesContainer");

  renderCategory("pao", "paesContainer");
}

function renderCategory(category, containerId) {
  const container = document.getElementById(containerId);

  const filtered = products.filter((product) => product.category === category);

  container.innerHTML = "";

  filtered.forEach((product) => {
    let priceText = "";

    if (product.category === "docinho") {
      priceText = `A partir de ${formatCurrency(product.unitPrice)}`;
    } else if (product.category === "pao") {
      priceText = `A partir de ${formatCurrency(product.sizes.pequeno)}`;
    } else {
      priceText = formatCurrency(product.price);
    }

    container.innerHTML += `

      <div class="product-card">

        <div class="product-image">

          <img
            src="${product.image}"
            alt="${product.name}"
          >

        </div>

        <div class="product-info">

          <h4>
            ${product.name}
          </h4>

          <p>
            ${product.description}
          </p>

          <div
            class="product-price-preview"
          >

            ${priceText}

          </div>

          <button
            onclick="
            openProductModal(
            ${product.id}
            )"
          >

            Escolher

          </button>

        </div>

      </div>

    `;
  });
}

/* ==================================
   MODAL PRODUTO
================================== */

function openProductModal(id) {
  selectedProduct = products.find((product) => product.id === id);

  document.getElementById("productModal").classList.add("active");

  document.getElementById("modalProductName").innerText = selectedProduct.name;

  const docinhoOptions = document.getElementById("docinhoOptions");

  const breadOptions = document.getElementById("breadOptions");

  if (selectedProduct.category === "docinho") {
    docinhoOptions.style.display = "block";

    breadOptions.style.display = "none";

    document.getElementById("quantity").value = 10;
  } else if (selectedProduct.category === "pao") {
    docinhoOptions.style.display = "none";

    breadOptions.style.display = "block";

    document.getElementById("quantity").value = 1;
  } else {
    docinhoOptions.style.display = "none";

    breadOptions.style.display = "none";

    document.getElementById("quantity").value = 1;
  }

  updateModalPrice();
  validateQuantity();
}

function closeProductModal() {
  document.getElementById("productModal").classList.remove("active");
}

/* ==================================
   PREÇO DO MODAL
================================== */

function updateModalPrice() {
  if (!selectedProduct) return;

  const quantity = parseInt(document.getElementById("quantity").value) || 0;

  if (typeof validateBreadOrder === "function" && !validateBreadOrder()) {
    return;
  }

  let total = 0;

  if (selectedProduct.category === "docinho") {
    const type = document.querySelector(
      'input[name="tipoPedido"]:checked',
    ).value;

    if (type === "cento") {
      total = selectedProduct.hundredPrice * quantity;
    } else {
      total = selectedProduct.unitPrice * quantity;
    }
  } else if (selectedProduct.category === "pao") {
    const size = document.getElementById("breadSize").value;

    total = selectedProduct.sizes[size] * quantity;
  } else {
    total = selectedProduct.price * quantity;
  }

  document.getElementById("modalPrice").innerText = formatCurrency(total);
}

/* ==================================
   EVENTOS DO MODAL
================================== */

document.addEventListener("change", updateModalPrice);

document.addEventListener("input", function () {
  updateModalPrice();

  validateQuantity();
});

/* TROCA AUTOMATICA DE QUANDITADE MINIMA */

document.addEventListener("change", function (e) {
  if (
    e.target.name === "tipoPedido" &&
    selectedProduct &&
    selectedProduct.category === "docinho"
  ) {
    const quantityInput = document.getElementById("quantity");

    if (e.target.value === "cento") {
      quantityInput.value = 1;
      quantityInput.min = 1;
    } else {
      quantityInput.value = 10;
      quantityInput.min = 10;
    }

    updateModalPrice();
    validateQuantity();
  }
});

/* ==================================
   ADICIONAR AO CARRINHO
================================== */

function addProductToCart() {
  const quantity = parseInt(document.getElementById("quantity").value) || 0;

  if (quantity <= 0) {
    alert("Informe uma quantidade válida.");

    return;
  }

  let item = {};

  if (selectedProduct.category === "docinho") {
    const type = document.querySelector(
      'input[name="tipoPedido"]:checked',
    ).value;

    if (type === "unidade" && quantity < 10) {
      showToast("Mínimo de 10 unidades por sabor.");

      return;
    }

    /* MODIFICAÇÃO */

    item = {
      category: selectedProduct.category,

      name: selectedProduct.name,

      quantity,

      type,

      price:
        type === "cento"
          ? selectedProduct.hundredPrice
          : selectedProduct.unitPrice,

      total:
        type === "cento"
          ? selectedProduct.hundredPrice * quantity
          : selectedProduct.unitPrice * quantity,
    };

    /* item = {
      name: selectedProduct.name,

      quantity,

      type,

      price:
        type === "cento"
          ? selectedProduct.hundredPrice
          : selectedProduct.unitPrice,

      total:
        type === "cento"
          ? selectedProduct.hundredPrice * quantity
          : selectedProduct.unitPrice * quantity,
    }; */
  } else if (selectedProduct.category === "pao") {
    const size = document.getElementById("breadSize").value;

    /* MODIFICAÇÃO */

    item = {
      category: selectedProduct.category,

      name: selectedProduct.name,

      quantity,

      size,

      price: selectedProduct.sizes[size],

      total: selectedProduct.sizes[size] * quantity,
    };

    /* item = {
      name: selectedProduct.name,

      quantity,

      size,

      price: selectedProduct.sizes[size],

      total: selectedProduct.sizes[size] * quantity,
    }; */
  } else {
    /* MODIFICAÇÃO 3 */

    item = {
      category: selectedProduct.category,

      name: selectedProduct.name,

      quantity,

      price: selectedProduct.price,

      total: selectedProduct.price * quantity,
    };

    /* item = {
      name: selectedProduct.name,

      quantity,

      price: selectedProduct.price,

      total: selectedProduct.price * quantity,
    }; */
  }

  cart.push(item);

  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart();

  showToast("Produto adicionado ao carrinho!");

  closeProductModal();
}

/* ==================================
   RENDER CARRINHO
================================== */

function renderCart() {
  const container = document.getElementById("cartItems");

  const totalElement = document.getElementById("cartTotal");

  const countElement = document.getElementById("cartCount");

  countElement.innerText = cart.length;

  if (cart.length === 0) {
    container.innerHTML = `
      <p class="empty-cart">
        Seu carrinho está vazio.
      </p>
    `;

    totalElement.innerText = "R$ 0,00";

    return;
  }

  let totalCart = 0;

  container.innerHTML = "";

  cart.forEach((item, index) => {
    totalCart += item.total || 0;

    container.innerHTML += `

        <div class="cart-item">

          <h4>
            ${item.name}
          </h4>

          <div
            class="quantity-controls"
          >

            <button
              class="qty-btn"
              onclick="
              decreaseQuantity(
              ${index}
              )"
            >
              -
            </button>

            <span
              class="qty-number"
            >
              ${item.quantity}
            </span>

            <button
              class="qty-btn"
              onclick="
              increaseQuantity(
              ${index}
              )"
            >
              +
            </button>

          </div>

          ${
            item.type === "unidade"
              ? `
              <p>
                Pedido por unidade
              </p>
            `
              : ""
          }

          ${
            item.type === "cento"
              ? `
              <p>
                Pedido por cento
              </p>
            `
              : ""
          }

          ${
            item.size
              ? `
              <p>
                Tamanho:
                ${item.size}
              </p>
            `
              : ""
          }

          <p>

            ${formatCurrency(item.total)}

          </p>

          <button
            onclick="
            removeItem(
            ${index}
            )"
          >

            Remover

          </button>

        </div>

      `;
  });

  totalElement.innerText = formatCurrency(totalCart);
}

/* ==================================
   ATUALIZAR TOTAL ITEM
================================== */

function updateItemTotal(index) {
  const item = cart[index];

  item.total = item.price * item.quantity;
}

/* ==================================
   AUMENTAR QUANTIDADE
================================== */

function increaseQuantity(index) {
  cart[index].quantity++;

  updateItemTotal(index);

  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart();
}

/* ==================================
   DIMINUIR QUANTIDADE
================================== */

function decreaseQuantity(index) {
  const item = cart[index];

  if (item.type === "unidade" && item.quantity <= 10) {
    alert("O mínimo é 10 unidades por sabor.");

    return;
  }

  if (item.type !== "unidade" && item.quantity <= 1) {
    removeItem(index);

    return;
  }

  item.quantity--;

  updateItemTotal(index);

  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart();
}

/* ==================================
   REMOVER ITEM
================================== */

function removeItem(index) {
  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart();
}

/* ==================================
   ABRIR / FECHAR CARRINHO
================================== */

function toggleCart() {
  const sidebar = document.getElementById("cartSidebar");

  const overlay = document.getElementById("cartOverlay");

  const whatsapp = document.querySelector(".floating-whatsapp");

  const opened = sidebar.classList.toggle("active");

  if (overlay) {
    overlay.classList.toggle("active");
  }

  if (whatsapp) {
    whatsapp.style.display = opened ? "none" : "flex";
  }
}

/* ==================================
   FECHAR AO CLICAR NO OVERLAY
================================== */

const overlay = document.getElementById("cartOverlay");

if (overlay) {
  overlay.addEventListener("click", () => {
    document.getElementById("cartSidebar").classList.remove("active");

    overlay.classList.remove("active");

    const whatsapp = document.querySelector(".floating-whatsapp");

    if (whatsapp) {
      whatsapp.style.display = "flex";
    }
  });
}

/* ==================================
   CHECKOUT
================================== */

function openCheckout() {
  if (cart.length === 0) {
    showToast("Adicione produtos ao carrinho.");

    return;
  }

  const sidebar = document.getElementById("cartSidebar");

  const overlay = document.getElementById("cartOverlay");

  const whatsapp = document.querySelector(".floating-whatsapp");

  sidebar.classList.remove("active");

  if (overlay) {
    overlay.classList.remove("active");
  }

  if (whatsapp) {
    whatsapp.style.display = "flex";
  }

  document.getElementById("checkoutModal").classList.add("active");
}

function closeCheckout() {
  document.getElementById("checkoutModal").classList.remove("active");
}

/* ==================================
   ENVIAR PEDIDO
================================== */

document
  .getElementById("checkoutForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("customerName").value;

    const phone = document.getElementById("customerPhone").value;

    const address = document.getElementById("customerAddress").value;

    const deliveryDateRaw = document.getElementById("deliveryDate").value;

    let deliveryDate = "";

    if (deliveryDateRaw) {
      const [year, month, day] = deliveryDateRaw.split("-");
      deliveryDate = `${day}/${month}/${year.slice(-2)}`;
    }

    const paymentMethod = document.getElementById("paymentMethod").value;

    const changeFor = document.getElementById("changeFor").value;

    const notes = document.getElementById("notes").value;

    let total = 0;

    let itemsText = "";

    cart.forEach((item) => {
      total += item.total;

      let itemInfo = `• ${item.name}\n` + `Quantidade: ${item.quantity}\n`;

      if (item.type) {
        itemInfo += `Tipo: ${item.type}\n`;
      }

      if (item.size) {
        itemInfo += `Tamanho: ${item.size}\n`;
      }

      itemInfo += `Valor: ${formatCurrency(item.total)}\n`;

      itemsText += itemInfo + "\n";
    });

    if (typeof validateBreadDate === "function" && !validateBreadDate()) {
      alert("Os pães são produzidos apenas aos sábados e domingos.");

      return;
    }

    const message = `*NOVO PEDIDO*

*CLIENTE*
Nome: ${name}
WhatsApp: ${phone}

*ENTREGA*
Endereço: ${address}
Data: ${deliveryDate}

*ITENS*
${itemsText}*TOTAL:* ${formatCurrency(total)}

*PAGAMENTO*
Forma: ${paymentMethod}
Troco para: ${changeFor || "Não informado"}

*OBSERVAÇÕES*
${notes || "Nenhuma"}`;

    const whatsappNumber = "5562994630576";

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,

      "_blank",
    );

    cart.length = 0;

    localStorage.removeItem("cart");

    renderCart();

    closeCheckout();

    document.getElementById("checkoutForm").reset();
  });

/* ==================================
   FILTRO DE CATEGORIAS
================================== */

function filterProducts(category, button) {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  const docinho = document.getElementById("categoria-docinho");

  const bolo = document.getElementById("categoria-bolo");

  const cookie = document.getElementById("categoria-cookie");

  const pao = document.getElementById("categoria-pao");

  if (category === "all") {
    docinho.style.display = "block";

    bolo.style.display = "block";

    cookie.style.display = "block";

    pao.style.display = "block";

    return;
  }

  docinho.style.display = category === "docinho" ? "block" : "none";

  bolo.style.display = category === "bolo" ? "block" : "none";

  cookie.style.display = category === "cookie" ? "block" : "none";

  pao.style.display = category === "pao" ? "block" : "none";
}

/* ==================================
   DATA MÍNIMA DE ENTREGA
================================== */

function configureDeliveryDate() {
  const deliveryInput = document.getElementById("deliveryDate");

  if (!deliveryInput) return;

  const today = new Date();

  today.setDate(today.getDate() + 1);

  const year = today.getFullYear();

  const month = String(today.getMonth() + 1).padStart(2, "0");

  const day = String(today.getDate()).padStart(2, "0");

  deliveryInput.min = `${year}-${month}-${day}`;
}

/* ==================================
   FECHAR MODAIS
================================== */

window.addEventListener("click", function (event) {
  const productModal = document.getElementById("productModal");

  const checkoutModal = document.getElementById("checkoutModal");

  if (event.target === productModal) {
    closeProductModal();
  }

  if (event.target === checkoutModal) {
    closeCheckout();
  }
});

/* ==================================
   ESC FECHA MODAIS
================================== */

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeProductModal();

    closeCheckout();
  }
});

/* ==================================
   TELEFONE
================================== */

const phoneField = document.getElementById("customerPhone");

if (phoneField) {
  phoneField.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");
  });
}

/* ==================================
   INICIALIZAÇÃO
================================== */

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();

  renderCart();

  configureDeliveryDate();

  updateModalPrice();
});

/* ==================================
   FIM DO ARQUIVO
================================== */

function validateQuantity() {
  if (!selectedProduct || selectedProduct.category !== "docinho") {
    return;
  }

  const type = document.querySelector('input[name="tipoPedido"]:checked').value;

  const quantity = parseInt(document.getElementById("quantity").value) || 0;

  const warning = document.getElementById("quantityWarning");

  if (type === "unidade") {
    if (quantity < 10) {
      warning.style.display = "block";
    } else {
      warning.style.display = "none";
    }
  } else {
    warning.style.display = "none";
  }
}

/* ANBURGUER BUTTON */

function toggleMenu() {
  const menu = document.getElementById("mobileMenu");

  menu.classList.toggle("active");
}

function showToast(message) {
  const toast = document.getElementById("toast");

  const text = document.getElementById("toastMessage");

  text.innerText = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* =========================
   TOAST ALERT
========================= */

function showToast(message) {
  const toast = document.getElementById("toast");

  const text = document.getElementById("toastMessage");

  text.innerText = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}
