console.log("ONIX STORE ONLINE");

/* EFEITO SCROLL NO HEADER */
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    header.classList.toggle("scroll", window.scrollY > 50);
});

/* GERADOR AUTOMÁTICO DE BOLINHAS NEON EM ONDAS */
function createParticles() {
    const container = document.getElementById("particles-container");
    const particleCount = 40; 

    for (let i = 0; i < particleCount; i++) {
        const bubble = document.createElement("div");
        bubble.classList.add("bubble");

        const size = Math.random() * 27 + 8;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 100}vw`;

        const duration = Math.random() * 8 + 6; 
        const delay = Math.random() * 8; 
        bubble.style.animationDuration = `${duration}s`;
        bubble.style.animationDelay = `-${delay}s`; 

        container.appendChild(bubble);
    }
}
window.addEventListener("DOMContentLoaded", createParticles);

/* LOGICA DE ABRIR E FECHAR O MENU HAMBÚRGUER */
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navMenu = document.getElementById("nav-menu");

mobileMenuBtn.addEventListener("click", () => {
    mobileMenuBtn.classList.toggle("active"); 
    navMenu.classList.toggle("active");       
});

const navLinks = document.querySelectorAll("nav a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        mobileMenuBtn.classList.remove("active");
        navMenu.classList.remove("active");
    });
});


/* SISTEMA DE FILTRAGEM POR CATEGORIAS */
const categoryButtons = document.querySelectorAll(".category-btn");
const productCards = document.querySelectorAll(".products-grid .card");

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        productCards.forEach(card => {
            const cardCategory = card.getAttribute("data-category");

            if (filterValue === "all" || cardCategory === filterValue) {
                card.classList.remove("hidden-category");
            } else {
                card.classList.add("hidden-category");
            }
        });
    });
});


/* LÓGICA DE GERENCIAMENTO DO CARRINHO */
let cart = [];
let totalCartValue = 0;

const cartSidebar = document.getElementById("cart-sidebar");
const cartIconBtn = document.getElementById("cart-icon-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartItemsContainer = document.getElementById("cart-items-container");
const cartCount = document.getElementById("cart-count");
const cartTotalPrice = document.getElementById("cart-total-price");
const checkoutBtn = document.getElementById("checkout-btn");

// Elementos do Modal do PIX
const pixModal = document.getElementById("pix-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const modalTotalValue = document.getElementById("modal-total-value");
const copyPixBtn = document.getElementById("copy-pix-btn");
const pixKeyInput = document.getElementById("pix-key-input");
const confirmPaymentBtn = document.getElementById("confirm-payment-btn");
const modalActionsArea = document.getElementById("modal-actions-area");
const countdownArea = document.getElementById("countdown-area");
const timerSeconds = document.getElementById("timer-seconds");

cartIconBtn.addEventListener("click", () => {
    cartSidebar.classList.add("open");
    mobileMenuBtn.classList.remove("active");
    navMenu.classList.remove("active");
});
closeCartBtn.addEventListener("click", () => cartSidebar.classList.remove("open"));

const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
addToCartButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        const card = e.target.closest(".card");
        const id = card.getAttribute("data-id");
        const name = card.getAttribute("data-name");
        const price = parseInt(card.getAttribute("data-price"));

        addItemToCart(id, name, price);
        cartSidebar.classList.add("open");
    });
});

function addItemToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    updateCartUI();
}

function removeItemFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}
window.removeItemFromCart = removeItemFromCart;

function updateCartUI() {
    cartItemsContainer.innerHTML = "";
    let totalItemsCount = 0;
    totalCartValue = 0;

    cart.forEach(item => {
        totalItemsCount += item.quantity;
        totalCartValue += (item.price * item.quantity);

        const itemElement = document.createElement("div");
        itemElement.classList.add("cart-item");
        itemElement.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name} (x${item.quantity})</h4>
                <p>R$ ${(item.price * item.quantity).toLocaleString('pt-BR')}</p>
            </div>
            <button class="remove-item-btn" onclick="removeItemFromCart('${item.id}')">Remover</button>
        `;
        cartItemsContainer.appendChild(itemElement);
    });

    cartCount.innerText = totalItemsCount;
    cartTotalPrice.innerText = `R$ ${totalCartValue.toLocaleString('pt-BR')}`;
}

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }
    modalActionsArea.classList.remove("hidden");
    countdownArea.classList.add("hidden");
    modalTotalValue.innerText = `R$ ${totalCartValue.toLocaleString('pt-BR')}`;
    
    cartSidebar.classList.remove("open");
    pixModal.classList.add("active");
});

closeModalBtn.addEventListener("click", () => {
    pixModal.classList.remove("active");
});

copyPixBtn.addEventListener("click", () => {
    pixKeyInput.select();
    pixKeyInput.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(pixKeyInput.value);
    
    copyPixBtn.innerText = "Copiado!";
    setTimeout(() => { copyPixBtn.innerText = "Copiar"; }, 2000);
});

confirmPaymentBtn.addEventListener("click", () => {
    modalActionsArea.classList.add("hidden");
    countdownArea.classList.remove("hidden");
    
    let secondsLeft = 5;
    timerSeconds.innerText = secondsLeft;
    
    const countdownInterval = setInterval(() => {
        secondsLeft--;
        timerSeconds.innerText = secondsLeft;
        
        if (secondsLeft <= 0) {
            clearInterval(countdownInterval);
            alert("Pagamento confirmado com sucesso! Seu pedido foi computado.");
            cart = [];
            updateCartUI();
            pixModal.classList.remove("active");
        }
    }, 1000);
});


/* LÓGICA DO MODAL DE DETALHES DO PRODUTO (QUICK VIEW) */
const productModal = document.getElementById("product-modal");
const closeProductModalBtn = document.getElementById("close-product-modal-btn");
const modalPImg = document.getElementById("modal-p-img");
const modalPName = document.getElementById("modal-p-name");
const modalPPrice = document.getElementById("modal-p-price");
const modalPSpecs = document.getElementById("modal-p-specs");
const modalAddToCartBtn = document.getElementById("modal-add-to-cart-btn");

// BANCO DE DADOS ATUALIZADO (7 PRODUTOS)
const productDetailsDatabase = {
    "1": {
        specs: [
            "Ecrã Super Retina XDR de 6.9 polegadas",
            "Processor A19 Pro Chip ultra-veloz",
            "Câmara Traseira Quádrupla de 108 MP",
            "Conexão 6G Ready e Bateria para 48h"
        ],
        rawPrice: 4999
    },
    "2": {
        specs: [
            "Resolução Gráfica 8K Nativa a 120 FPS",
            "Armazenamento SSD Ultra Fast de 2TB",
            "Tecnologia Avançada de Ray Tracing PSSR",
            "Inclui comando DualSense Edge Edição Ónix"
        ],
        rawPrice: 24999
    },
    "3": {
        specs: [
            "Caixa de Titânio Aeroespacial de 49mm",
            "Sensor de Monitorização de Saúde Avançado",
            "Bateria de Longa Duração (Até 72 horas)",
            "Resistência à água e poeira IP6X Certificada"
        ],
        rawPrice: 9999
    },
    "4": {
        specs: [
            "Ecrãs Micro-OLED 4K individuais para cada olho",
            "Rastreio ocular e de mãos ultra-preciso sem comandos",
            "Áudio Espacial Personalizado com mapeamento de ambiente",
            "Modo Pass-Through em tempo real com zero latência"
        ],
        rawPrice: 29999
    },
    "5": {
        specs: [
            "Cancelamento Ativo de Ruído Pro (ANC) de nível industrial",
            "Áudio Espacial Dinâmico com rastreio de cabeça",
            "Almofadas de malha acústica respirável ultra premium",
            "Autonomia de até 20 horas com carregamento ultra rápido"
        ],
        rawPrice: 5999
    },
    "6": {
        specs: [
            "Gráficos espetaculares com suporte a jogos em 4K dinâmico",
            "Tecnologia HDR para cores incrivelmente vibrantes",
            "Armazenamento interno de 1TB para salvar seus jogos favoritos",
            "Acesso à biblioteca gigante de clássicos do PS4"
        ],
        rawPrice: 2199
    },
    "7": {
        specs: [
            "O Xbox mais rápido e poderoso de todos os tempos",
            "Jogue em 4K real com taxas de quadros de até 120 FPS",
            "Arquitetura Xbox Velocity com SSD customizado de 1TB",
            "Retrocompatibilidade total com quatro gerações de Xbox"
        ],
        rawPrice: 4299
    }
};

let currentOpenedProductId = null;

const productImages = document.querySelectorAll(".product-img img");
productImages.forEach(img => {
    img.style.cursor = "pointer";
    img.addEventListener("click", (e) => {
        const card = e.target.closest(".card");
        const id = card.getAttribute("data-id");
        const name = card.getAttribute("data-name");
        const priceText = card.querySelector(".price").innerText;
        
        currentOpenedProductId = id;
        modalPImg.src = e.target.src;
        modalPName.innerText = name;
        modalPPrice.innerText = priceText;
        
        modalPSpecs.innerHTML = "";
        const details = productDetailsDatabase[id];
        if (details) {
            details.specs.forEach(spec => {
                const li = document.createElement("li");
                li.innerText = spec;
                modalPSpecs.appendChild(li);
            });
        }
        productModal.classList.add("active");
    });
});

closeProductModalBtn.addEventListener("click", () => {
    productModal.classList.remove("active");
});

modalAddToCartBtn.addEventListener("click", () => {
    if (currentOpenedProductId) {
        const details = productDetailsDatabase[currentOpenedProductId];
        const card = document.querySelector(`.card[data-id="${currentOpenedProductId}"]`);
        const name = card.getAttribute("data-name");
        
        addItemToCart(currentOpenedProductId, name, details.rawPrice);
        productModal.classList.remove("active");
        cartSidebar.classList.add("open");
    }
});