const PRODUCTS = [
    { id: 'porteño', title: 'Porteño', desc: 'Bondiola tierna marinada con salsa criolla y chimichurri', price: 1250 },
    { id: 'chacarero', title: 'Chacarero', desc: 'Cerdo desmenuzado cocido a fuego lento con especias', price: 1200 },
    { id: 'parrillero', title: 'Parrillero', desc: 'Clásico asado argentino en tiras con vegetales grillados', price: 1350 },
    { id: 'gaucho', title: 'Gaucho', desc: 'Vacío jugoso a la parrilla con guarnición de papas', price: 1300 },
    { id: 'costero', title: 'Costero', desc: 'Mezcla de mariscos y pescado fresco con salsa especial', price: 1400 },
    { id: 'picante', title: 'Picante', desc: 'Guiso criollo con carne y especias picantes', price: 1100 },
];

let cart = [];

const productsContainer = document.getElementById('products');
const cartModal = document.getElementById('cart-modal');
const openCartBtn = document.getElementById('open-cart');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsList = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const clearCartBtn = document.getElementById('clear-cart');
const sendWhatsappBtn = document.getElementById('send-whatsapp');

function renderProducts(){
    productsContainer.innerHTML = '';
    PRODUCTS.forEach(p => {
        const card = document.createElement('article');
        card.className = 'product';
        card.innerHTML = `
            <div class="prod-info">
                <h4>${p.title}</h4>
                <p>${p.desc}</p>
                <div class="prod-meta">
                    <div class="price">$${p.price}</div>
                    <button class="btn add" data-id="${p.id}">Agregar</button>
                </div>
            </div>
        `;
        productsContainer.appendChild(card);
    });

    document.querySelectorAll('.btn.add').forEach(b=>{
        b.addEventListener('click', () => addToCart(b.dataset.id));
    });
}

function addToCart(id){
    const prod = PRODUCTS.find(p=>p.id === id);
    if(!prod) return;
    const exist = cart.find(i=>i.id===id);
    if(exist) exist.qty++;
    else cart.push({ id:prod.id, title:prod.title, price:prod.price, qty:1 });
    updateUI();
}

function updateUI(){
    const totalQty = cart.reduce((s,i)=>s + i.qty, 0);
    cartCount.innerText = totalQty;
    const total = cart.reduce((s,i)=>s + i.qty * i.price, 0);
    cartTotal.innerText = `$${total}`;
}

function openCart(){
    renderCartItems();
    cartModal.classList.remove('hidden');
}

function closeCart(){
    cartModal.classList.add('hidden');
}

function renderCartItems(){
    cartItemsList.innerHTML = '';
    if(cart.length === 0){
        cartItemsList.innerHTML = '<li style="text-align:center;color:var(--muted)">El carrito está vacío</li>';
        cartTotal.innerText = '$0';
        return;
    }
    cart.forEach(item=>{
        const li = document.createElement('li');
        li.innerHTML = `
            <div><strong>${item.title}</strong> <span class="qty">x${item.qty}</span></div>
            <div class="item-controls">
                <span style="margin-right:10px">$${item.price * item.qty}</span>
                <button class="btn secondary small dec" data-id="${item.id}">-</button>
                <button class="btn secondary small inc" data-id="${item.id}">+</button>
                <button class="btn secondary small rem" data-id="${item.id}">×</button>
            </div>
        `;
        cartItemsList.appendChild(li);
    });

    cartItemsList.querySelectorAll('.inc').forEach(b=>b.addEventListener('click', ()=> modifyQty(b.dataset.id, 1)));
    cartItemsList.querySelectorAll('.dec').forEach(b=>b.addEventListener('click', ()=> modifyQty(b.dataset.id, -1)));
    cartItemsList.querySelectorAll('.rem').forEach(b=>b.addEventListener('click', ()=> removeItem(b.dataset.id)));
    updateUI();
}

function modifyQty(id, delta){
    const it = cart.find(i=>i.id===id);
    if(!it) return;
    it.qty += delta;
    if(it.qty <= 0) cart = cart.filter(i=>i.id!==id);
    renderCartItems();
}

function removeItem(id){
    cart = cart.filter(i=>i.id !== id);
    renderCartItems();
}

function clearCart(){
    cart = [];
    renderCartItems();
    updateUI();
}

function sendWhatsApp(){
    if(cart.length === 0){
        alert('El carrito está vacío.');
        return;
    }
    const storePhone = '5493547637740';
    let text = '🍽️ *Pedido desde Tablet:*%0A%0A';
    cart.forEach(it=>{
        text += `• ${it.title} x${it.qty} = $${it.qty * it.price}%0A`;
    });
    const total = cart.reduce((s,i)=>s+i.qty*i.price,0);
    text += `%0A💰 *Total: $${total}*%0A%0A📍 Mesa: ______%0A📝 Observaciones: ______`;
    const url = `https://wa.me/${storePhone}?text=${text}`;
    window.open(url, '_blank');
}

openCartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
clearCartBtn.addEventListener('click', () => { if(confirm('¿Vaciar el carrito?')) clearCart(); });
sendWhatsappBtn.addEventListener('click', sendWhatsApp);

renderProducts();
updateUI();
