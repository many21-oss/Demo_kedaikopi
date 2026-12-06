// GANTI DATA: Sesuaikan daftar menu, harga, deskripsi, dan URL foto asli kedai Anda di array ini
const menuData = [
  {
    name: "Es Kopi Susu Rupa",
    category: "coffee",
    price: "Rp 24.000",
    signature: true,
    desc: "Espresso house-blend berpadu susu segar creamy dan gula aren organik racikan khas.",
    // GANTI FOTO: Foto Es Kopi Susu
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Caramel Macchiato",
    category: "coffee",
    price: "Rp 29.000",
    signature: false,
    desc: "Espresso lembut dengan steamed milk, sirup vanila, dan saus karamel buatan sendiri.",
    // GANTI FOTO: Foto Latte / Macchiato
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Japanese Iced Filter",
    category: "coffee",
    price: "Rp 28.000",
    signature: true,
    desc: "Seduhan manual V60 biji single-origin nusantara dengan cita rasa floral dan segar.",
    // GANTI FOTO: Foto Manual Brew
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Uji Matcha Latte",
    category: "non-coffee",
    price: "Rp 28.000",
    signature: true,
    desc: "Bubuk matcha asli Jepang grade ceremonial dikocok lembut bersama susu segar.",
    // GANTI FOTO: Foto Matcha Latte
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Artisan Dark Chocolate",
    category: "non-coffee",
    price: "Rp 26.000",
    signature: false,
    desc: "Cokelat hitam pekat khas Sulawesi dengan tekstur velvety, nikmat disajikan panas atau dingin.",
    // GANTI FOTO: Foto Minuman Cokelat
    image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Butter Croissant & Kaya",
    category: "snacks",
    price: "Rp 25.000",
    signature: true,
    desc: "Croissant renyah berlapis mentega Prancis yang dipanggang hangat dengan selai srikaya.",
    // GANTI FOTO: Foto Croissant / Pastry
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80"
  }
];

const menuGrid = document.getElementById("menuGrid");
const tabButtons = document.querySelectorAll(".tab-btn");

// Fungsi merender kartu menu berdasarkan kategori
function renderMenu(filterCategory = "all") {
  menuGrid.innerHTML = "";

  const filteredItems = filterCategory === "all"
    ? menuData
    : menuData.filter(item => item.category === filterCategory);

  filteredItems.forEach(item => {
    const badgeHTML = item.signature
      ? `<span class="badge-signature">★ Signature</span>`
      : "";

    const card = document.createElement("article");
    card.className = "menu-card";
    card.innerHTML = `
      <div class="menu-img-box">
        ${badgeHTML}
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
      </div>
      <div class="menu-content">
        <div>
          <div class="menu-title-row">
            <h3>${item.name}</h3>
            <span class="menu-price">${item.price}</span>
          </div>
          <p class="menu-desc">${item.desc}</p>
        </div>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

// Event listener untuk setiap tombol kategori
tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    tabButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    const selectedCategory = button.getAttribute("data-category");
    renderMenu(selectedCategory);
  });
});

// Tampilkan semua menu saat halaman pertama kali dibuka
document.addEventListener("DOMContentLoaded", () => {
  renderMenu("all");
});