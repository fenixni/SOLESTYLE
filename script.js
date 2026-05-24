// ---------------------- КОРЗИНА ----------------------
let cart = [];
const cartCountSpan = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotalSpan = document.getElementById('cartTotal');
const closeCartModal = document.getElementById('closeCartModal');
const cartIcon = document.getElementById('cartIcon');

function openCartModal() { renderCartModal(); cartModal.style.display = 'flex'; }
function closeCartModalFn() { cartModal.style.display = 'none'; }
if (cartIcon) cartIcon.addEventListener('click', (e) => { e.preventDefault(); openCartModal(); });
if (closeCartModal) closeCartModal.addEventListener('click', closeCartModalFn);
window.addEventListener('click', (e) => { if (e.target === cartModal) closeCartModalFn(); });

function addToCart(product) {
    const existing = cart.find(item => item.name === product.name);
    if (existing) existing.quantity++;
    else cart.push({ ...product, quantity: 1 });
    updateCartCount();
    alert(`✅ ${product.name} wurde in den Warenkorb gelegt.`);
}
function updateCartCount() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountSpan) cartCountSpan.innerText = totalCount;
}
function renderCartModal() {
    if (!cartItemsList) return;
    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p>Dein Warenkorb ist leer.</p>';
        cartTotalSpan.innerText = '0';
        return;
    }
    let html = '';
    let total = 0;
    cart.forEach((item, idx) => {
        const itemTotal = item.priceNum * item.quantity;
        total += itemTotal;
        html += `
            <div>
                <span><strong>${item.name}</strong> (${item.quantity}x)</span>
                <span>${itemTotal.toFixed(2)} €</span>
                <button class="remove-item-btn" data-index="${idx}">❌</button>
            </div>
        `;
    });
    cartItemsList.innerHTML = html;
    cartTotalSpan.innerText = total.toFixed(2);
    document.querySelectorAll('.remove-item-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(btn.getAttribute('data-index'));
            cart.splice(index, 1);
            renderCartModal();
            updateCartCount();
        });
    });
}
const checkoutBtn = document.getElementById('checkoutBtn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) { alert('Dein Warenkorb ist leer.'); return; }
        alert(`✅ Bestellung aufgegeben!\n\nArtikel:\n${cart.map(i => `${i.name} x${i.quantity}`).join('\n')}\n\nGesamt: ${cartTotalSpan.innerText} €`);
        cart = [];
        renderCartModal();
        updateCartCount();
        closeCartModalFn();
    });
}

// ---------------------- ТОВАРЫ ----------------------
const products = [
    { name: "Nike Shox", priceNum: 179, price: "179€", brand: "nike", img: "https://i.ibb.co/CpyDY711/image.png" },
    { name: "Nike Initiator", priceNum: 149, price: "149€", brand: "nike", img: "https://i.ibb.co/JWPmv2qc/image.png" },
    { name: "New Balance 9060", priceNum: 169, price: "169€", brand: "nb", img: "https://i.ibb.co/1fjNbgHW/image.png" },
    { name: "New Balance 530", priceNum: 159, price: "159€", brand: "nb", img: "https://i.ibb.co/6RYxydvR/image.png" },
    { name: "Balenciaga 3 XL", priceNum: 899, price: "899€", brand: "balenciaga", img: "https://i.ibb.co/jPN443xb/image.png" },
    { name: "Balenciaga 10 XL", priceNum: 799, price: "799€", brand: "balenciaga", img: "https://i.ibb.co/5gBWX6Xz/image.png" }
];

const productGrid = document.getElementById('productGrid');
function renderProducts(filter = 'all') {
    const filtered = filter === 'all' ? products : products.filter(p => p.brand === filter);
    productGrid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <img src="${p.img}" alt="${p.name}" loading="lazy">
            <h3>${p.name}</h3>
            <div class="price">${p.price}</div>
            <button class="btn btn-outline buy-btn" data-name="${p.name}" data-price="${p.priceNum}">In den Warenkorb</button>
        </div>
    `).join('');
    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.getAttribute('data-name');
            const priceNum = parseFloat(btn.getAttribute('data-price'));
            const product = products.find(p => p.name === name);
            if (product) addToCart(product);
        });
    });
}
function attachFilterEvents() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.removeEventListener('click', () => {});
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.getAttribute('data-filter'));
        });
    });
}
function renderFilterButtons() {
    const filterBar = document.querySelector('.filter-bar');
    if (!filterBar) return;
    filterBar.innerHTML = `
        <button class="filter-btn active" data-filter="all">Alle</button>
        <button class="filter-btn" data-filter="nike">Nike</button>
        <button class="filter-btn" data-filter="nb">New Balance</button>
        <button class="filter-btn" data-filter="balenciaga">Balenciaga</button>
    `;
    attachFilterEvents();
    renderProducts();
}
if (document.querySelector('.filter-bar')) renderFilterButtons();
else renderProducts();

// ---------------------- МОБИЛЬНОЕ МЕНЮ ----------------------
const mobileBtn = document.getElementById('mobileMenuBtn');
const nav = document.querySelector('.nav');
if (mobileBtn && nav) {
    mobileBtn.addEventListener('click', () => {
        if (nav.style.display === 'flex') nav.style.display = 'none';
        else {
            nav.style.display = 'flex';
            nav.style.flexDirection = 'column';
            nav.style.position = 'absolute';
            nav.style.top = '70px';
            nav.style.left = '0';
            nav.style.width = '100%';
            nav.style.backgroundColor = 'rgba(15,15,25,0.95)';
            nav.style.padding = '20px';
            nav.style.gap = '16px';
            nav.style.zIndex = '1000';
        }
    });
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            nav.style.display = 'flex';
            nav.style.position = 'static';
            nav.style.flexDirection = 'row';
            nav.style.padding = '0';
            nav.style.backgroundColor = 'transparent';
        } else if (nav.style.display !== 'flex') nav.style.display = 'none';
    });
}

// ---------------------- ФОРМЫ ----------------------
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('✅ Deine Nachricht wurde gesendet. Wir melden uns bald!');
        contactForm.reset();
    });
}
document.getElementById('newsletterBtn')?.addEventListener('click', () => alert('📧 Vielen Dank! Du erhältst bald unseren Newsletter.'));

// Модальное окно быстрого заказа
const orderModal = document.getElementById('orderModal');
const closeOrderModal = document.getElementById('closeOrderModal');
const orderNowNav = document.getElementById('orderNowNavBtn');
const orderNowHero = document.getElementById('orderNowHeroBtn');
function openOrderModalFunc(e) { if(e) e.preventDefault(); orderModal.style.display = 'flex'; }
function closeOrderModalFunc() { orderModal.style.display = 'none'; }
if (orderNowNav) orderNowNav.addEventListener('click', openOrderModalFunc);
if (orderNowHero) orderNowHero.addEventListener('click', openOrderModalFunc);
if (closeOrderModal) closeOrderModal.addEventListener('click', closeOrderModalFunc);
window.addEventListener('click', (e) => { if (e.target === orderModal) closeOrderModalFunc(); });

const orderForm = document.getElementById('orderForm');
if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('orderName').value;
        const email = document.getElementById('orderEmail').value;
        const phone = document.getElementById('orderPhone').value;
        const model = document.getElementById('orderModel').value;
        const address = document.getElementById('orderAddress').value;
        alert(`✅ Bestellung eingegangen!\n\nName: ${name}\nE-Mail: ${email}\nTel: ${phone}\nModell: ${model}\nAdresse: ${address}\n\nWir melden uns in 24h.`);
        orderForm.reset();
        closeOrderModalFunc();
    });
}