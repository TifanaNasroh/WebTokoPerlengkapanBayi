
// ==========================================
// TINYTOTS - BABY SHOP
// Project UAS - Digital Store & Order Management
// ==========================================

// DATA PRODUK
const products = [
    {
        id: 1,
        name: "Baju Bayi Pastel",
        category: "Pakaian",
        price: 100000,
        desc: "Set pakaian lembut dan nyaman untuk aktivitas bayi.",
        image: "bajubayi.jpg"
    },
     {
        id: 2,
        name: "Baju Bayi earth Tone Collection",
        category: "Pakaian",
        price: 125000,
        desc: "Koleksi Warna pakaian yang klasik.",
        image: "bajubayi2.jpg"
    },
    {
        id: 3,
        name: "Little Socks",
        category: "Pakaian",
        price: 50000,
        desc: "Bahan lembut & nyaman untuk kehangatan baby.",
        image: "kaoskaki.jpg"
    },
     {
        id: 4,
        name: "Cozy Baby Set",
        category: "Pakaian",
        price: 75000,
        desc: "Set perlengkapan bayi yang terdiri dari kupluk, kaos kaki dan sarung tangan dengan bahan lembut",
        image: "setkupluk.jpg"
    },
    {
        id: 5,
        name: "Set peralatan minum bayi",
        category: "Perlengkapan makan & minum",
        price: 100000,
        desc: "Botol praktis untuk menemani waktu minum bayi.",
        image: "setminum.jpg"
    },
    {
        id: 6,
        name: "Peralatan Makan Bayi",
        category: "Perlengkapan makan & minum",
        price: 250000,
        desc: "Peralatan makan mungil untuk belajar makan.",
        image: "setmakan.jpg"
    },
    {
        id: 6,
        name: "Handuk Bayi Lembut",
        category: "Perawatan Bayi",
        price: 105000,
        desc: "Handuk halus untuk mengeringkan tubuh bayi.",
        image: "handuk.jpg"
    },
    {
        id: 7,
        name: "Set Care Kit",
        category: "Perawatan Bayi",
        price: 99000,
        desc: "Paket perlengkapan perawatan bayi yang praktis dan lengkap untuk menjaga kebersihanv si kecil",
        image: "kit.jpg"
    },
    {
        id: 8,
        name: "Baby Telon Oil",
        category: "Perawatan Bayi",
        price: 32000,
        desc: "Memberikan sensasi hangat dan nyaman setelah mandi maupun saat cuaca dingin",
        image: "minyaktelon.jpg"
    },
     {
        id: 9,
        name: "Baby Bathub",
        category: "Perawatan Bayi",
        price: 185000,
        desc: "Bak mandi bayi yang praktis dan nyaman untuk menemani waktu mandi si kecil.",
        image: "bak.jpg"
    },
     {
        id: 10,
        name: "Baby Skincare",
        category: "Perawatan Bayi",
        price: 399000,
        desc: "Perawatan kulit lembut untuk menjaga kulit si kecil tetap bersih, lembap, dan terawat setiap hari.",
        image: "skincare.jpg"
    },
     {
        id: 11,
        name: "Thermometer",
        category: "Perawatan Bayi",
        price: 89000,
        desc: "Termometer praktis untuk membantu mengukur suhu tubuh si kecil dengan mudah dan cepat.",
        image: "termometer.jpg"
    },
    {
        id: 12,
        name: "Baby Diapers S",
        category: "Baby Diapers",
        price: 75000,
        desc: "Size S: 3–7 kg 🧸",
        image: "popoks.png"
    },
     {
        id: 13,
        name: "Baby Diapers M",
        category: "Baby Diapers",
        price: 85000,
        desc: "Size M: 6–11 kg 🧸",
        image: "popokm.png"
    },
     {
        id: 14,
        name: "Baby Diapers L",
        category: "Baby Diapers",
        price: 95000,
        desc: "Size L: 9–14 kg 🧸",
        image: "popokl.png"
    },
     {
        id: 15,
        name: "Baby Diapers XL",
        category: "Baby Diapers",
        price: 105000,
        desc: "Size XL: 12–17 kg 🧸",
        image: "popokxl.png"
    },
    {
        id: 16,
        name: "Baby Blanket",
        category: "Perlengkapan Tidur",
        price: 78000,
        desc: "Selimut hangat untuk waktu istirahat si kecil.",
        image: "selimut.jpg"
    },
     {
        id: 17,
        name: "Baby Bedsheet",
        category: "Perlengkapan Tidur",
        price: 85000,
        desc: "Kain sprei lembut dengan bahan nyaman dan motif lucu, cocok untuk melengkapi tempat tidur si kecil.",
        image: "bedsheet.jpg"
    },
    {
        id: 18,
        name: "Baby Pillow",
        category: "Perlengkapan Tidur",
        price: 75000,
        desc: "Bantal bayi berbahan lembut dengan desain lucu untuk melengkapi perlengkapan tidur si kecil.",
        image: "pillow.jpg"
    },
    {
        id: 19,
        name: "Baby Mosquito Net",
        category: "Perlengkapan Tidur",
        price: 75000,
        desc: "Kelambu bayi dengan bahan ringan dan nyaman untuk melindungi si kecil dari gigitan nyamuk",
        image: "kelambu.jpg"
    },
     {
        id: 20,
        name: "Baby Mattress",
        category: "Perlengkapan Tidur",
        price: 555000,
        desc: "Kasur bayi dengan permukaan rata dan nyaman untuk menemani waktu istirahat si kecil.",
        image: "kasur.jpg"
    },
    {
        id: 21,
        name: "Baby High Chair",
        category: "Perlengkapan makan & minum",
        price: 350000,
        desc: "Kursi makan bayi yang praktis dan nyaman untuk menemani si kecil saat waktu makan.",
        image: "meja.jpg"
    },
];

// ==========================================
// PENGATURAN DATA
// ==========================================

let cart = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem("TinyTots-cart") || "[]"
    );

    cart = Array.isArray(savedCart)
        ? savedCart.filter(item =>
            products.some(p => p.id === Number(item.id)) &&
            Number(item.qty) > 0
        ).map(item => ({
            id: Number(item.id),
            qty: Number(item.qty)
        }))
        : [];
} catch (error) {
    cart = [];
}

let activeCategory = "Semua";

const rupiah = number =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);

const categories = [
    "Semua",
    ...new Set(products.map(product => product.category))
];

// ==========================================
// MENAMPILKAN FILTER KATEGORI
// ==========================================

function renderFilters() {
    const filterContainer = document.getElementById("categoryFilters");

    if (!filterContainer) return;

    filterContainer.innerHTML = categories.map(category => `
        <button
            class="filter-btn ${category === activeCategory ? "active" : ""}"
            data-category="${category}">
            ${category}
        </button>
    `).join("");

    document.querySelectorAll(".filter-btn").forEach(button => {
        button.addEventListener("click", function () {
            activeCategory = this.dataset.category;
            renderFilters();
            renderProducts();
        });
    });
}

// ==========================================
// MENAMPILKAN DAFTAR PRODUK
// ==========================================

function renderProducts() {
    const productGrid = document.getElementById("productGrid");
    const searchInput = document.getElementById("searchInput");
    const emptyMessage = document.getElementById("emptyMessage");

    if (!productGrid) {
        console.error("Elemen productGrid tidak ditemukan!");
        return;
    }

    const keyword = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const filteredProducts = products.filter(product => {

        const matchCategory =
            activeCategory === "Semua" ||
            product.category === activeCategory;

        const matchSearch =
            product.name.toLowerCase().includes(keyword) ||
            product.desc.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword);

        return matchCategory && matchSearch;
    });

    if (emptyMessage) {
        emptyMessage.classList.toggle(
            "d-none",
            filteredProducts.length > 0
        );
    }

    productGrid.innerHTML = filteredProducts.map(product => `
        <div class="col-6 col-lg-3">
            <article class="product-card">

                <div class="product-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.src='https://placehold.co/600x450/f0efe7/687761?text=TinyTots'">

                    <span class="product-category">
                        ${product.category}
                    </span>
                </div>

                <div class="product-info">

                    <h5>${product.name}</h5>

                    <p>${product.desc}</p>

                    <div class="d-flex justify-content-between align-items-center">

                        <span class="price">
                            ${rupiah(product.price)}
                        </span>

                        <button
                            class="add-btn"
                            onclick="addToCart(${product.id})"
                            aria-label="Tambah ${product.name}">
                            <i class="bi bi-plus-lg"></i>
                        </button>

                    </div>
                </div>
            </article>
        </div>
    `).join("");

    console.log("Produk berhasil ditampilkan:", filteredProducts.length);
}

// ==========================================
// MENAMBAHKAN PRODUK KE KERANJANG
// ==========================================

function addToCart(id) {
    const product = products.find(p => p.id === id);

    if (!product) return;

    const item = cart.find(item => item.id === id);

    if (item) {
        item.qty++;
    } else {
        cart.push({
            id: id,
            qty: 1
        });
    }

    saveCart();

    showToast("Produk berhasil ditambahkan ke keranjang.");
}

// ==========================================
// MENYIMPAN KERANJANG
// ==========================================

function saveCart() {
    localStorage.setItem(
        "TinyTots-cart",
        JSON.stringify(cart)
    );

    renderCart();
}

// ==========================================
// MENGUBAH JUMLAH PRODUK
// ==========================================

function changeQty(id, delta) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.qty += delta;

    if (item.qty <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    saveCart();
}

// ==========================================
// MENAMPILKAN KERANJANG
// ==========================================

function renderCart() {
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");
    const cartItems = document.getElementById("cartItems");
    const checkoutBtn = document.getElementById("checkoutBtn");

    if (!cartCount || !cartTotal || !cartItems) return;

    // Hapus item yang tidak valid
    cart = cart.filter(item =>
        products.some(product => product.id === item.id)
    );

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.qty,
        0
    );

    const totalPrice = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);

        return sum + (product ? product.price * item.qty : 0);
    }, 0);

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = rupiah(totalPrice);

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center text-muted py-5">
                <i class="bi bi-bag fs-1"></i>
                <p class="mt-2">Keranjang masih kosong.</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => {
            const product = products.find(p => p.id === item.id);

            return `
                <div class="cart-row">

                    <img src="${product.image}" alt="${product.name}">

                    <div class="cart-row-info">

                        <b>${product.name}</b>

                        <span class="text-muted small">
                            ${rupiah(product.price)}
                        </span>

                        <div class="qty-control">

                            <button
                                onclick="changeQty(${product.id}, -1)">
                                −
                            </button>

                            <span>${item.qty}</span>

                            <button
                                onclick="changeQty(${product.id}, 1)">
                                +
                            </button>

                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }

    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }

    localStorage.setItem(
        "TinyTots-cart",
        JSON.stringify(cart)
    );
}

// ==========================================
// NOTIFIKASI
// ==========================================

function showToast(message) {
    const toastElement = document.getElementById("liveToast");
    const toastMessage = document.getElementById("toastMessage");

    if (!toastElement || !toastMessage || !window.bootstrap) {
        alert(message);
        return;
    }

    toastMessage.textContent = message;

    bootstrap.Toast.getOrCreateInstance(
        toastElement
    ).show();
}

// ==========================================
// PENCARIAN PRODUK
// ==========================================

function setupSearch() {
    const searchInput = document.getElementById("searchInput");

    if (!searchInput) return;

    searchInput.addEventListener("input", function () {
        renderProducts();
    });
}

// ==========================================
// KATEGORI PADA MENU BERANDA
// ==========================================

function setupCategoryLinks() {
    document.querySelectorAll("[data-jump-category]").forEach(tile => {

        tile.addEventListener("click", function () {
            activeCategory = this.dataset.jumpCategory;

            renderFilters();
            renderProducts();
        });

    });
}

// ==========================================
// PROSES CHECKOUT
// ==========================================

function setupCheckout() {

    const checkoutBtn = document.getElementById("checkoutBtn");

    if (!checkoutBtn) return;

    checkoutBtn.addEventListener("click", function () {

        if (cart.length === 0) return;

        const total = cart.reduce((sum, item) => {
            const product = products.find(p => p.id === item.id);

            return sum + product.price * item.qty;
        }, 0);

        const orderPreview = document.getElementById("orderPreview");

        if (orderPreview) {
            orderPreview.innerHTML = `
                <b>Ringkasan Pesanan</b><br>

                ${cart.map(item => {
                    const product = products.find(p => p.id === item.id);

                    return `${product.name} × ${item.qty}`;
                }).join("<br>")}

                <hr>

                <b>Total: ${rupiah(total)}</b>
            `;
        }

        if (window.bootstrap) {
            bootstrap.Offcanvas.getOrCreateInstance(
                document.getElementById("cartPanel")
            ).hide();

            bootstrap.Modal.getOrCreateInstance(
                document.getElementById("checkoutModal")
            ).show();
        }
    });
}

// ==========================================
// FORM PEMESANAN
// ==========================================

function setupCheckoutForm() {

    const checkoutForm = document.getElementById("checkoutForm");

    if (!checkoutForm) return;

    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (cart.length === 0) return;

        const formData = Object.fromEntries(
            new FormData(checkoutForm).entries()
        );

        const orderNo = "TT" + Date.now().toString().slice(-7);

        const total = cart.reduce((sum, item) => {
            const product = products.find(p => p.id === item.id);

            return sum + product.price * item.qty;
        }, 0);

        const order = {
            orderNo: orderNo,
            ...formData,

            items: cart.map(item => {
                const product = products.find(p => p.id === item.id);

                return {
                    product: product.name,
                    qty: item.qty,
                    price: product.price
                };
            }),

            total: total,
            date: new Date().toLocaleString("id-ID")
        };

        let history = [];

        try {
            history = JSON.parse(
                localStorage.getItem("TinyTots-orders") || "[]"
            );

            if (!Array.isArray(history)) history = [];

        } catch (error) {
            history = [];
        }

        history.push(order);

        localStorage.setItem(
            "TinyTots-orders",
            JSON.stringify(history)
        );

        cart = [];

        saveCart();

        checkoutForm.reset();

        if (window.bootstrap) {
            bootstrap.Modal.getOrCreateInstance(
                document.getElementById("checkoutModal")
            ).hide();
        }

        alert(
            "Pesanan berhasil dibuat!\n\n" +
            "Nomor pesanan: " + orderNo + "\n" +
            "Total: " + rupiah(total) + "\n\n" +
            "Terima kasih sudah berbelanja di TinyTots!"
        );
    });
}

// ==========================================
// MENJALANKAN SEMUA FUNGSI
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("TinyTots berhasil dijalankan.");

    renderFilters();

    renderProducts();

    renderCart();

    setupSearch();

    setupCategoryLinks();

    setupCheckout();

    setupCheckoutForm();

});
