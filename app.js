// Lógica principal - Toc Gourmet Sacolés

// --- Sabores Padrão ---
const DEFAULT_FLAVORS = [
    {
        id: "coco",
        name: "Coco Gourmet",
        category: "fruta",
        price: 6.00,
        desc: "Sabor tropical e cremosidade impecável, feito com coco ralado fresco e base premium de Leite Ninho.",
        img: "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "abacaxi-coco",
        name: "Abacaxi com Coco",
        category: "fruta",
        price: 6.00,
        desc: "A combinação perfeita da acidez suave do abacaxi com a doçura e cremosidade do coco fresco.",
        img: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "ninho-nutella",
        name: "Ninho com Nutella",
        category: "especial",
        price: 8.00,
        desc: "O campeão de vendas! Nossa base ultra cremosa de Leite Ninho recheada com Nutella pura de verdade.",
        img: "https://images.unsplash.com/photo-1582208993730-84664e3b37de?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "mousse-morango",
        name: "Mousse de Morango",
        category: "cremoso",
        price: 7.00,
        desc: "Super cremoso e aerado como um mousse de verdade, feito com morangos selecionados e Leite Ninho.",
        img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "mousse-maracuja",
        name: "Mousse de Maracujá",
        category: "cremoso",
        price: 7.00,
        desc: "Equilíbrio exato entre o azedinho do maracujá e a doçura do leite condensado. Muito cremoso!",
        img: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "chocolate",
        name: "Chocolate Gourmet",
        category: "cremoso",
        price: 6.50,
        desc: "Sabor intenso de chocolate belga, com a consistência aveludada do leite condensado e pó de cacau nobre.",
        img: "https://images.unsplash.com/photo-1548907040-4d42b5212510?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "pistache-amendoim",
        name: "Pistache com Amendoim",
        category: "especial",
        price: 8.00,
        desc: "Sabor sofisticado do pistache combinado com a crocância e sabor marcante do amendoim triturado.",
        img: "https://images.unsplash.com/photo-1505394033641-4d324d10107e?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "pudim",
        name: "Pudim de Leite",
        category: "especial",
        price: 7.00,
        desc: "Gostinho clássico de pudim de vó, com calda de caramelo artesanal mesclada na base cremosa.",
        img: "https://images.unsplash.com/photo-1528975604071-b4daaf775583?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "mousse-limao",
        name: "Mousse de Limão",
        category: "cremoso",
        price: 7.00,
        desc: "Refrescante, cítrico e cremoso na medida certa. Feito com suco natural de limões selecionados.",
        img: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "abacate",
        name: "Creme de Abacate",
        category: "fruta",
        price: 6.50,
        desc: "Ultra aveludado e saudável. Creme rico feito com polpa pura de abacates frescos e leite ninho.",
        img: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "batida-maracuja",
        name: "Batida de Maracujá",
        category: "especial",
        price: 7.00,
        desc: "Inspirado na famosa batida, combinando polpa de maracujá concentrada e creme condensado premium.",
        img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=80"
    },
    {
        id: "ninho-puro",
        name: "Leite Ninho Tradicional",
        category: "cremoso",
        price: 6.00,
        desc: "Nossa base clássica pura. O verdadeiro sabor do leite em pó com leite condensado. Simplesmente divino.",
        img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80"
    }
];

// --- Dados Padrão da Loja ---
const DEFAULT_SETTINGS = {
    whatsapp: "22992623997",
    address: "Jardim Caiçara, Cabo Frio - RJ",
    deliveryFee: 5.00,
    welcomeMsg: "Olá! Gostaria de fazer um pedido da Toc Gourmet Sacolés:"
};

// --- Estado da Aplicação ---
let flavors = [];
let settings = {};
let cart = [];
let isAdminMode = false;
let gameDiscountWon = false;

// --- Seletores do DOM ---
const flavorsGrid = document.getElementById("flavors-grid");
const adminToggleBtn = document.getElementById("admin-toggle");
const adminBanner = document.getElementById("admin-banner");
const adminBannerCloseBtn = document.getElementById("admin-banner-close");
const adminPanelSection = document.getElementById("admin-panel");
const saveSettingsBtn = document.getElementById("save-settings-btn");
const categoryButtons = document.querySelectorAll(".btn-category");

// Elementos do Carrinho
const cartSidebar = document.getElementById("cart-sidebar");
const cartOverlay = document.getElementById("cart-overlay");
const cartToggleBtn = document.getElementById("cart-toggle");
const cartCloseBtn = document.getElementById("cart-sidebar-close");
const cartItemsContainer = document.getElementById("cart-items-container");
const cartBadgeCount = document.getElementById("cart-badge-count");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartDeliveryEl = document.getElementById("cart-delivery");
const cartTotalEl = document.getElementById("cart-total");
const discountIndicator = document.getElementById("discount-indicator");
const checkoutBtn = document.getElementById("btn-checkout");
const paymentMethodSelect = document.getElementById("payment-method");
const deliveryAddressText = document.getElementById("delivery-address");

// Elementos dos Modais
const editFlavorModal = document.getElementById("edit-flavor-modal");
const closeEditModalBtn = document.getElementById("close-edit-modal");
const editFlavorForm = document.getElementById("edit-flavor-form");
const btnCancelEdit = document.getElementById("btn-cancel-edit");
const editImageOption = document.getElementById("edit-flavor-image-option");
const groupImageUrl = document.getElementById("group-image-url");
const groupImageFile = document.getElementById("group-image-file");
const fileInput = document.getElementById("edit-flavor-image-file");
const fileNameDisplay = document.getElementById("file-name-display");

const editHeroModal = document.getElementById("edit-hero-modal");
const closeHeroModalBtn = document.getElementById("close-hero-modal");
const editHeroForm = document.getElementById("edit-hero-form");
const editHeroImgBtn = document.getElementById("edit-hero-img-btn");
const btnCancelHeroEdit = document.getElementById("btn-cancel-hero-edit");
const heroImageOption = document.getElementById("edit-hero-image-option");
const heroGroupImageUrl = document.getElementById("hero-group-image-url");
const heroGroupImageFile = document.getElementById("hero-group-image-file");
const heroFileInput = document.getElementById("edit-hero-image-file");
const heroFileNameDisplay = document.getElementById("hero-file-name-display");
const heroImg = document.getElementById("hero-img");

// Elementos do Mini-Game
const startGameBoardBtn = document.getElementById("start-game-btn");
const gameBoardContainer = document.getElementById("game-board-container");
const gameBoard = document.getElementById("game-board");
const gameTimeEl = document.getElementById("game-time");
const gameMovesEl = document.getElementById("game-moves");
const couponDisplay = document.getElementById("coupon-display");
const copyCouponBtn = document.getElementById("copy-coupon-btn");
const promoCodeText = document.getElementById("promo-code");

// Elementos de Contato
const contatoPhoneText = document.getElementById("contato-phone-text");
const contatoAddressText = document.getElementById("contato-address-text");

// --- Inicialização ---
document.addEventListener("DOMContentLoaded", () => {
    loadSettings();
    loadFlavors();
    renderFlavors();
    updateCartUI();
    setupEventListeners();
    setupGame();
});

// --- Carregamento de Dados ---
function loadFlavors() {
    const saved = localStorage.getItem("toc_flavors");
    if (saved) {
        try {
            flavors = JSON.parse(saved);
        } catch (e) {
            console.error("Erro ao ler sabores do LocalStorage, usando padrões", e);
            flavors = [...DEFAULT_FLAVORS];
        }
    } else {
        flavors = [...DEFAULT_FLAVORS];
        saveFlavorsToStorage();
    }
}

function saveFlavorsToStorage() {
    localStorage.setItem("toc_flavors", JSON.stringify(flavors));
}

function loadSettings() {
    const saved = localStorage.getItem("toc_settings");
    if (saved) {
        try {
            settings = JSON.parse(saved);
        } catch (e) {
            settings = { ...DEFAULT_SETTINGS };
        }
    } else {
        settings = { ...DEFAULT_SETTINGS };
        saveSettingsToStorage();
    }

    // Carregar imagem de destaque personalizada se houver
    const savedHero = localStorage.getItem("toc_hero_img");
    if (savedHero) {
        heroImg.src = savedHero;
    }

    // Carregar logo personalizada
    const savedLogo = localStorage.getItem("toc_logo");
    if (savedLogo) {
        document.getElementById("shop-logo").src = savedLogo;
        const logoUrlInput = document.getElementById("shop-logo-url");
        if (logoUrlInput && !savedLogo.startsWith("data:")) {
            logoUrlInput.value = savedLogo;
        }
    }

    // Atualizar UI com dados de contato
    updateContactUI();
}

function saveSettingsToStorage() {
    localStorage.setItem("toc_settings", JSON.stringify(settings));
}

function updateContactUI() {
    // Atualizar formulário admin
    document.getElementById("shop-whatsapp").value = settings.whatsapp;
    document.getElementById("shop-address").value = settings.address;
    document.getElementById("shop-delivery-fee").value = settings.deliveryFee.toFixed(2);
    document.getElementById("shop-welcome-msg").value = settings.welcomeMsg;

    // Atualizar rodapé e contatos públicos
    contatoAddressText.innerText = settings.address;
    
    // Formatar telefone público (ex: 22992623997 -> (22) 99262-3997)
    const num = settings.whatsapp;
    if (num.length === 11) {
        contatoPhoneText.innerText = `(${num.substring(0, 2)}) ${num.substring(2, 7)}-${num.substring(7)}`;
    } else {
        contatoPhoneText.innerText = num;
    }
}

// --- Renderização do Cardápio ---
function renderFlavors(filterCategory = "todos") {
    flavorsGrid.innerHTML = "";

    const filtered = filterCategory === "todos" 
        ? flavors 
        : flavors.filter(f => f.category === filterCategory);

    filtered.forEach(flavor => {
        const card = document.createElement("div");
        card.className = "flavor-card";
        card.setAttribute("data-id", flavor.id);

        const categoryLabel = flavor.category === "cremoso" ? "Cremoso" 
                            : flavor.category === "fruta" ? "Fruta Gourmet" 
                            : "Especial";

        card.innerHTML = `
            <div class="flavor-card-img-container">
                <span class="flavor-card-badge">${categoryLabel}</span>
                <img src="${flavor.img}" alt="${flavor.name}" class="flavor-card-img" onerror="this.src='https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80'">
                <button class="admin-card-edit-btn hidden-admin-only" onclick="openEditFlavorModal('${flavor.id}')" title="Editar este sabor">
                    <i class="ri-pencil-fill"></i>
                </button>
            </div>
            <div class="flavor-card-info">
                <div class="flavor-card-header">
                    <h3 class="flavor-card-title">${flavor.name}</h3>
                    <div class="flavor-card-price-container">
                        <span class="flavor-card-price">R$ ${flavor.price.toFixed(2)}</span>
                        <button class="btn-inline-edit-price hidden-admin-only" onclick="openEditFlavorModal('${flavor.id}')" title="Editar Preço">
                            <i class="ri-edit-line"></i>
                        </button>
                    </div>
                </div>
                <p class="flavor-card-desc">${flavor.desc}</p>
                <button class="btn btn-primary btn-block" onclick="addToCart('${flavor.id}')">
                    <i class="ri-add-line"></i> Adicionar ao Carrinho
                </button>
            </div>
        `;
        flavorsGrid.appendChild(card);
    });

    // Se estiver em modo admin, adiciona o card para adicionar novo sabor
    if (isAdminMode) {
        const addCard = document.createElement("div");
        addCard.className = "flavor-card card-add-new";
        addCard.innerHTML = `
            <div class="card-add-new-icon"><i class="ri-add-circle-line"></i></div>
            <h3 class="card-add-new-title">Adicionar Sabor</h3>
            <p class="card-add-new-desc">Clique aqui para criar um novo sabor no cardápio</p>
        `;
        addCard.addEventListener("click", openAddFlavorModal);
        flavorsGrid.appendChild(addCard);
    }
}

// --- Modo Editor (Admin) ---
function toggleAdminMode() {
    isAdminMode = !isAdminMode;
    document.body.classList.toggle("admin-mode", isAdminMode);
    adminToggleBtn.classList.toggle("active", isAdminMode);
    adminBanner.classList.toggle("hidden", !isAdminMode);
    adminPanelSection.classList.toggle("hidden", !isAdminMode);

    // Re-renderizar sabores para incluir/ocultar card de adicionar sabor
    const activeCategoryBtn = document.querySelector(".btn-category.active");
    const activeCat = activeCategoryBtn ? activeCategoryBtn.getAttribute("data-category") : "todos";
    renderFlavors(activeCat);

    if (isAdminMode) {
        window.scrollTo({ top: adminPanelSection.offsetTop - 100, behavior: 'smooth' });
    }
}

// --- Modal de Edição/Adição de Sabor ---
window.openAddFlavorModal = function() {
    document.getElementById("modal-flavor-title").innerText = "Adicionar Sabor Gourmet";
    document.getElementById("edit-flavor-id").value = "";
    document.getElementById("edit-flavor-name").value = "";
    document.getElementById("edit-flavor-price").value = "";
    document.getElementById("edit-flavor-category").value = "cremoso";
    document.getElementById("edit-flavor-desc").value = "Todos feitos com leite ninho, leite condensado e leite em pó, sem adição de água, super cremoso.";

    // Reset inputs de imagem
    document.getElementById("edit-flavor-image-url").value = "";
    fileInput.value = "";
    fileNameDisplay.innerText = "Nenhuma imagem selecionada";
    editImageOption.value = "url";
    groupImageUrl.classList.remove("hidden");
    groupImageFile.classList.add("hidden");

    editFlavorModal.classList.add("open");
};

window.openEditFlavorModal = function(flavorId) {
    const flavor = flavors.find(f => f.id === flavorId);
    if (!flavor) return;

    document.getElementById("modal-flavor-title").innerText = "Editar Sabor Gourmet";
    document.getElementById("edit-flavor-id").value = flavor.id;
    document.getElementById("edit-flavor-name").value = flavor.name;
    document.getElementById("edit-flavor-price").value = flavor.price;
    document.getElementById("edit-flavor-category").value = flavor.category;
    document.getElementById("edit-flavor-desc").value = flavor.desc;

    // Reset inputs de imagem
    document.getElementById("edit-flavor-image-url").value = flavor.img.startsWith("data:") ? "" : flavor.img;
    fileInput.value = "";
    fileNameDisplay.innerText = "Nenhuma imagem selecionada";
    editImageOption.value = "url";
    groupImageUrl.classList.remove("hidden");
    groupImageFile.classList.add("hidden");

    editFlavorModal.classList.add("open");
};

function closeEditFlavorModal() {
    editFlavorModal.classList.remove("open");
}

// --- Modal de Destaque Hero ---
function openEditHeroModal() {
    heroFileInput.value = "";
    heroFileNameDisplay.innerText = "Nenhuma imagem selecionada";
    heroImageOption.value = "url";
    document.getElementById("edit-hero-image-url").value = heroImg.src.startsWith("data:") ? "" : heroImg.src;
    
    heroGroupImageUrl.classList.remove("hidden");
    heroGroupImageFile.classList.add("hidden");

    editHeroModal.classList.add("open");
}

function closeEditHeroModal() {
    editHeroModal.classList.remove("open");
}

// --- Event Listeners dos Modais de Imagem ---
editImageOption.addEventListener("change", (e) => {
    if (e.target.value === "url") {
        groupImageUrl.classList.remove("hidden");
        groupImageFile.classList.add("hidden");
    } else {
        groupImageUrl.classList.add("hidden");
        groupImageFile.classList.remove("hidden");
    }
});

fileInput.addEventListener("change", (e) => {
    if (e.target.files.length > 0) {
        fileNameDisplay.innerText = e.target.files[0].name;
    } else {
        fileNameDisplay.innerText = "Nenhuma imagem selecionada";
    }
});

heroImageOption.addEventListener("change", (e) => {
    if (e.target.value === "url") {
        heroGroupImageUrl.classList.remove("hidden");
        heroGroupImageFile.classList.add("hidden");
    } else {
        heroGroupImageUrl.classList.add("hidden");
        heroGroupImageFile.classList.remove("hidden");
    }
});

heroFileInput.addEventListener("change", (e) => {
    if (e.target.files.length > 0) {
        heroFileNameDisplay.innerText = e.target.files[0].name;
    } else {
        heroFileNameDisplay.innerText = "Nenhuma imagem selecionada";
    }
});

// --- Lógica do Carrinho ---
window.addToCart = function(flavorId) {
    const flavor = flavors.find(f => f.id === flavorId);
    if (!flavor) return;

    const existing = cart.find(item => item.id === flavorId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: flavor.id,
            name: flavor.name,
            price: flavor.price,
            img: flavor.img,
            qty: 1
        });
    }

    updateCartUI();
    
    // Animação de adicionar no botão flutuante
    cartToggleBtn.classList.add("animate-pulse");
    setTimeout(() => cartToggleBtn.classList.remove("animate-pulse"), 500);

    // Abre o carrinho para dar feedback visual
    openCart();
};

window.changeQty = function(flavorId, amount) {
    const item = cart.find(i => i.id === flavorId);
    if (!item) return;

    item.qty += amount;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== flavorId);
    }
    
    updateCartUI();
};

window.removeFromCart = function(flavorId) {
    cart = cart.filter(i => i.id !== flavorId);
    updateCartUI();
};

function openCart() {
    cartSidebar.classList.add("open");
    cartOverlay.classList.add("open");
}

function closeCart() {
    cartSidebar.classList.remove("open");
    cartOverlay.classList.remove("open");
}

function updateCartUI() {
    // Contagem de itens
    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    cartBadgeCount.innerText = totalItems;

    // Promoção Frete Grátis: a partir de 3 unidades o frete é grátis
    let currentDeliveryFee = settings.deliveryFee;
    let isFreeShipping = false;
    if (totalItems >= 3) {
        currentDeliveryFee = 0.00;
        isFreeShipping = true;
    }

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-message">
                <i class="ri-shopping-basket-line"></i>
                <p>Seu carrinho está vazio. Escolha alguns sabores deliciosos acima!</p>
            </div>
        `;
        cartSubtotalEl.innerText = "R$ 0,00";
        cartDeliveryEl.innerText = `R$ ${settings.deliveryFee.toFixed(2)}`;
        cartTotalEl.innerText = `R$ ${settings.deliveryFee.toFixed(2)}`;
        return;
    }

    cartItemsContainer.innerHTML = "";
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.qty;
        
        const itemRow = document.createElement("div");
        itemRow.className = "cart-item";
        itemRow.innerHTML = `
            <img src="${item.img}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80'">
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.name}</h4>
                <span class="cart-item-price">R$ ${(item.price * item.qty).toFixed(2)}</span>
            </div>
            <div class="cart-item-actions">
                <button class="btn-qty" onclick="changeQty('${item.id}', -1)">-</button>
                <span class="cart-item-qty">${item.qty}</span>
                <button class="btn-qty" onclick="changeQty('${item.id}', 1)">+</button>
                <button class="btn-remove-item" onclick="removeFromCart('${item.id}')" title="Remover"><i class="ri-delete-bin-line"></i></button>
            </div>
        `;
        cartItemsContainer.appendChild(itemRow);
    });

    // Calcular cupom se houver
    let discount = 0;
    if (gameDiscountWon) {
        discount = subtotal * 0.10;
        discountIndicator.classList.remove("hidden");
    } else {
        discountIndicator.classList.add("hidden");
    }

    const total = subtotal - discount + currentDeliveryFee;

    cartSubtotalEl.innerText = `R$ ${subtotal.toFixed(2)}`;
    
    if (isFreeShipping) {
        cartDeliveryEl.innerHTML = `<span style="text-decoration: line-through; color: var(--dark-light); font-size: 0.85rem;">R$ ${settings.deliveryFee.toFixed(2)}</span> <strong style="color: var(--accent);">Grátis!</strong>`;
    } else {
        cartDeliveryEl.innerText = `R$ ${settings.deliveryFee.toFixed(2)}`;
    }
    
    cartTotalEl.innerText = `R$ ${total.toFixed(2)}`;
}

// --- Lógica do Mini-Game (Memória Gourmet) ---
const CARD_EMOJIS = ["🥥", "🍍", "🍓", "🍋", "🍫", "🥑", "🥛", "🍮"];
let gameCards = [];
let flippedCards = [];
let matchedPairs = 0;
let movesCount = 0;
let gameTimerInterval = null;
let gameSeconds = 0;
let gameInProgress = false;

function setupGame() {
    // Resetar tabuleiro visual
    gameBoard.innerHTML = "";
    // Duplicar emojis para fazer pares
    const deck = [...CARD_EMOJIS, ...CARD_EMOJIS];
    
    // Embaralhar
    shuffle(deck);

    // Criar cards
    deck.forEach((emoji, index) => {
        const card = document.createElement("div");
        card.className = "memory-card";
        card.setAttribute("data-index", index);
        card.setAttribute("data-emoji", emoji);

        card.innerHTML = `
            <div class="card-front">${emoji}</div>
            <div class="card-back">TG</div>
        `;

        card.addEventListener("click", flipCard);
        gameBoard.appendChild(card);
    });
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startCelebration() {
    // Adicionar confetti básico se houver ou feedback de vitória
    gameDiscountWon = true;
    updateCartUI(); // atualizar desconto se o carrinho estiver aberto
    couponDisplay.classList.remove("hidden");
    promoCodeText.innerText = "CREMOSO10";
}

function flipCard() {
    if (!gameInProgress) return;
    if (flippedCards.length >= 2) return;
    if (this.classList.contains("flip")) return;

    this.classList.add("flip");
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        movesCount++;
        gameMovesEl.innerText = movesCount;
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.getAttribute("data-emoji") === card2.getAttribute("data-emoji");

    if (isMatch) {
        matchedPairs++;
        flippedCards = [];
        if (matchedPairs === CARD_EMOJIS.length) {
            endGame(true);
        }
    } else {
        setTimeout(() => {
            card1.classList.remove("flip");
            card2.classList.remove("flip");
            flippedCards = [];
        }, 1000);
    }
}

function startGame() {
    gameInProgress = true;
    matchedPairs = 0;
    movesCount = 0;
    gameSeconds = 0;
    flippedCards = [];
    gameMovesEl.innerText = "0";
    gameTimeEl.innerText = "00s";
    couponDisplay.classList.add("hidden");
    
    // Desbloquear tabuleiro
    gameBoardContainer.classList.remove("disabled");
    document.getElementById("game-overlay").classList.add("hidden");

    setupGame();

    // Começar timer
    if (gameTimerInterval) clearInterval(gameTimerInterval);
    gameTimerInterval = setInterval(() => {
        gameSeconds++;
        gameTimeEl.innerText = `${gameSeconds.toString().padStart(2, '0')}s`;
        
        if (gameSeconds >= 60) {
            endGame(false);
        }
    }, 1000);

    startGameBoardBtn.innerHTML = `<i class="ri-restart-line"></i> Reiniciar Jogo`;
}

function endGame(won) {
    clearInterval(gameTimerInterval);
    gameInProgress = false;

    if (won && gameSeconds <= 45) {
        startCelebration();
        alert(`Parabéns! Você completou em ${gameSeconds} segundos e ganhou 10% de desconto! O cupom CREMOSO10 foi ativado no seu carrinho.`);
    } else if (won) {
        alert(`Parabéns! Você completou em ${gameSeconds} segundos! Porém, para ganhar o cupom de 10% de desconto, complete em menos de 45 segundos.`);
    } else {
        alert("O tempo acabou! Tente novamente clicando em Reiniciar.");
        gameBoardContainer.classList.add("disabled");
        document.getElementById("game-overlay").classList.remove("hidden");
        document.getElementById("game-overlay").innerHTML = `
            <i class="ri-error-warning-line icon-lock"></i>
            <p>O tempo acabou! Reinicie o desafio para tentar novamente.</p>
        `;
    }
}

// --- Manipulação de Eventos Gerais ---
function setupEventListeners() {
    // Alternância do Admin
    adminToggleBtn.addEventListener("click", toggleAdminMode);
    adminBannerCloseBtn.addEventListener("click", toggleAdminMode);

    // Salvar configurações administrativas
    saveSettingsBtn.addEventListener("click", () => {
        const whatsappVal = document.getElementById("shop-whatsapp").value.trim().replace(/\D/g, "");
        const addressVal = document.getElementById("shop-address").value.trim();
        const deliveryFeeVal = parseFloat(document.getElementById("shop-delivery-fee").value);
        const welcomeVal = document.getElementById("shop-welcome-msg").value.trim();

        if (!whatsappVal || whatsappVal.length < 10) {
            alert("Por favor, digite um número de WhatsApp válido com DDD.");
            return;
        }

        settings.whatsapp = whatsappVal;
        settings.address = addressVal;
        settings.deliveryFee = isNaN(deliveryFeeVal) ? 0 : deliveryFeeVal;
        settings.welcomeMsg = welcomeVal;

        saveSettingsToStorage();
        updateContactUI();
        updateCartUI();
        
        alert("Configurações salvas com sucesso!");
    });

    // Filtros de Categoria
    categoryButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            categoryButtons.forEach(b => b.classList.remove("active"));
            e.currentTarget.classList.add("active");
            renderFlavors(e.currentTarget.getAttribute("data-category"));
        });
    });

    // Controles do Carrinho
    cartToggleBtn.addEventListener("click", openCart);
    cartCloseBtn.addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);

    // Controles dos Modais
    closeEditModalBtn.addEventListener("click", closeEditFlavorModal);
    btnCancelEdit.addEventListener("click", closeEditFlavorModal);
    
    closeHeroModalBtn.addEventListener("click", closeEditHeroModal);
    btnCancelHeroEdit.addEventListener("click", closeEditHeroModal);
    editHeroImgBtn.addEventListener("click", openEditHeroModal);

    // Submissão do Formulário de Edição/Adição de Sabores
    editFlavorForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const id = document.getElementById("edit-flavor-id").value;
        const name = document.getElementById("edit-flavor-name").value;
        const price = parseFloat(document.getElementById("edit-flavor-price").value);
        const category = document.getElementById("edit-flavor-category").value;
        const desc = document.getElementById("edit-flavor-desc").value;

        // Processamento de Imagem
        const saveFlavorData = (imgSource) => {
            if (id) {
                // Modo Edição
                const flavorIndex = flavors.findIndex(f => f.id === id);
                if (flavorIndex !== -1) {
                    flavors[flavorIndex] = {
                        ...flavors[flavorIndex],
                        name,
                        price,
                        category,
                        desc,
                        img: imgSource
                    };
                }
            } else {
                // Modo Criação/Adição
                const newId = "flavor-" + Date.now();
                flavors.push({
                    id: newId,
                    name,
                    price,
                    category,
                    desc,
                    img: imgSource || "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop&q=80"
                });
            }
            saveFlavorsToStorage();
            
            // Re-renderizar na categoria ativa
            const activeCategoryBtn = document.querySelector(".btn-category.active");
            const activeCat = activeCategoryBtn ? activeCategoryBtn.getAttribute("data-category") : "todos";
            renderFlavors(activeCat);
            
            updateCartUI();
            closeEditFlavorModal();
            alert(id ? "Sabor atualizado com sucesso!" : "Novo sabor adicionado com sucesso!");
        };

        if (editImageOption.value === "upload" && fileInput.files.length > 0) {
            const reader = new FileReader();
            reader.onload = (event) => saveFlavorData(event.target.result);
            reader.readAsDataURL(fileInput.files[0]);
        } else {
            const urlVal = document.getElementById("edit-flavor-image-url").value.trim();
            const existingFlavor = id ? flavors.find(f => f.id === id) : null;
            const fallbackImg = existingFlavor ? existingFlavor.img : "";
            saveFlavorData(urlVal || fallbackImg);
        }
    });

    // Submissão do Formulário do Hero Image
    editHeroForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const saveHeroData = (imgSource) => {
            heroImg.src = imgSource;
            localStorage.setItem("toc_hero_img", imgSource);
            closeEditHeroModal();
            alert("Imagem de destaque atualizada com sucesso!");
        };

        if (heroImageOption.value === "upload" && heroFileInput.files.length > 0) {
            const reader = new FileReader();
            reader.onload = (event) => saveHeroData(event.target.result);
            reader.readAsDataURL(heroFileInput.files[0]);
        } else {
            const urlVal = document.getElementById("edit-hero-image-url").value.trim();
            saveHeroData(urlVal || heroImg.src);
        }
    });

    // Evento Mini-Game
    startGameBoardBtn.addEventListener("click", startGame);

    copyCouponBtn.addEventListener("click", () => {
        navigator.clipboard.writeText("CREMOSO10");
        alert("Cupom CREMOSO10 copiado!");
    });

    // Enviar Pedido via WhatsApp
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) return;

        const address = deliveryAddressText.value.trim();
        if (!address) {
            alert("Por favor, preencha o endereço de entrega para finalizar seu pedido.");
            deliveryAddressText.focus();
            return;
        }

        // Formatação da mensagem do WhatsApp
        let message = `*${settings.welcomeMsg}*\n\n`;
        let subtotal = 0;
        let totalItems = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.qty;
            subtotal += itemTotal;
            totalItems += item.qty;
            message += `🔹 *${item.qty}x* ${item.name} - R$ ${item.price.toFixed(2)}/cada (Total: R$ ${itemTotal.toFixed(2)})\n`;
        });

        message += `\n-----------------------------\n`;
        message += `Subtotal: R$ ${subtotal.toFixed(2)}\n`;
        
        let discount = 0;
        if (gameDiscountWon) {
            discount = subtotal * 0.10;
            message += `Cupom Desconto: -R$ ${discount.toFixed(2)} (CREMOSO10)\n`;
        }

        // Promoção Frete Grátis 3+ unidades
        let currentDeliveryFee = settings.deliveryFee;
        if (totalItems >= 3) {
            currentDeliveryFee = 0.00;
            message += `Taxa de Entrega: GRÁTIS (Promoção 3+ un!)\n`;
        } else {
            message += `Taxa de Entrega: R$ ${settings.deliveryFee.toFixed(2)}\n`;
        }
        
        const total = subtotal - discount + currentDeliveryFee;
        message += `*Total Geral: R$ ${total.toFixed(2)}*\n`;
        message += `-----------------------------\n\n`;
        
        message += `📍 *Endereço de Entrega:* ${address}\n`;
        message += `💳 *Forma de Pagamento:* ${paymentMethodSelect.value}\n`;

        // Gerar URL e redirecionar
        const encodedMsg = encodeURIComponent(message);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=55${settings.whatsapp}&text=${encodedMsg}`;
        
        // Abrir em nova aba
        window.open(whatsappUrl, "_blank");
    });

    // Formulário de Sugestões
    const sugestaoForm = document.getElementById("sugestao-form");
    const sugestaoFeedback = document.getElementById("sugestao-feedback");
    
    sugestaoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const nome = document.getElementById("sugestao-nome").value;
        const texto = document.getElementById("sugestao-texto").value;

        // Apenas simulação de feedback bem-sucedido
        sugestaoFeedback.classList.remove("hidden");
        sugestaoForm.reset();

        setTimeout(() => {
            sugestaoFeedback.classList.add("hidden");
        }, 4000);
    });

    // --- Controles de Edição da Logo ---
    const logoImg = document.getElementById("shop-logo");
    const editLogoBtn = document.getElementById("edit-logo-btn");
    const logoUrlInput = document.getElementById("shop-logo-url");
    const logoFileInput = document.getElementById("shop-logo-file");

    const saveLogoData = (imgSource) => {
        logoImg.src = imgSource;
        localStorage.setItem("toc_logo", imgSource);
        alert("Logo da loja atualizada com sucesso!");
    };

    if (logoUrlInput) {
        logoUrlInput.addEventListener("change", (e) => {
            const val = e.target.value.trim();
            if (val) {
                saveLogoData(val);
            }
        });
    }

    if (logoFileInput) {
        logoFileInput.addEventListener("change", (e) => {
            if (e.target.files.length > 0) {
                const reader = new FileReader();
                reader.onload = (event) => saveLogoData(event.target.result);
                reader.readAsDataURL(e.target.files[0]);
            }
        });
    }

    if (editLogoBtn) {
        editLogoBtn.addEventListener("click", () => {
            if (logoFileInput) logoFileInput.click();
        });
    }

    // Clicar na logo diretamente no modo editor também abre upload
    if (logoImg) {
        logoImg.addEventListener("click", () => {
            if (isAdminMode && logoFileInput) {
                logoFileInput.click();
            }
        });
    }
}
