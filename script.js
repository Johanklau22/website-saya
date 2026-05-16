const coffeeItems = [
  { name: "Capuchino Late", price: 35000, description: "Favorit pelanggan dengan rasa creamy lembut.", image: "assets/images/capuchino-late.webp" },
  { name: "Espresso Gold", price: 25000, description: "Kopi pekat dengan aroma tajam.", image: "assets/images/espresso-gold.jpeg" },
  { name: "Americano Classic", price: 23000, description: "Ringan, halus, dan tetap berkarakter.", image: "assets/images/americano-classic.jpeg" },
  { name: "Kopi Susu Gula Aren", price: 28000, description: "Manis legit dengan sentuhan aren.", image: "assets/images/kopi-susu-gula-aren.jpeg" },
  { name: "Mocha Velvet", price: 32000, description: "Perpaduan kopi dan coklat yang mewah.", image: "assets/images/mocha-velvet.jpeg" },
  { name: "Caramel Latte", price: 34000, description: "Lembut dengan aksen karamel manis.", image: "assets/images/caramel-latte.jpeg" },
  { name: "Hazelnut Coffee", price: 33000, description: "Harum kacang dengan rasa creamy.", image: "assets/images/hazelnut-coffee.jpeg" },
  { name: "Vanilla Latte", price: 31000, description: "Wangi vanilla yang menenangkan.", image: "assets/images/vanilla-latte.jpeg" },
  { name: "Affogato Delight", price: 40000, description: "Espresso dan es krim yang memanjakan.", image: "assets/images/affogato-delight.jpeg" },
  { name: "Black Coffee Premium", price: 20000, description: "Hitam, kuat, dan tetap smooth.", image: "assets/images/black-coffee-premium.jpeg" }
];

const snackItems = [
  { name: "Roti Bakar Coklat", price: 22000, description: "Roti hangat dengan isian coklat lumer.", image: "assets/images/roti-bakar-coklat.jpeg" },
  { name: "Pisang Coklat Lumer", price: 24000, description: "Pisang manis dengan balutan coklat.", image: "assets/images/pisang-coklat-lumer.jpeg" },
  { name: "Pisang Coklat Keju", price: 26000, description: "Perpaduan gurih keju dan coklat.", image: "assets/images/pisang-coklat-keju.jpeg" },
  { name: "Kentang Goreng", price: 20000, description: "Kentang goreng renyah untuk teman kopi.", image: "assets/images/kentang-goreng.jpeg" },
  { name: "Mini Cake Coklat", price: 25000, description: "Kue mini rasa coklat yang lembut.", image: "assets/images/mini-cake-coklat.jpeg" },
  { name: "Mini Cake Stroberi", price: 25000, description: "Cake manis dengan rasa stroberi segar.", image: "assets/images/mini-cake-stroberi.jpeg" },
  { name: "Mocci Pandan", price: 23000, description: "Tekstur kenyal dengan aroma pandan.", image: "assets/images/mocci-pandan.jpeg" },
  { name: "Mocci Coklat", price: 23000, description: "Mochi coklat lembut dan manis.", image: "assets/images/mocci-coklat.jpeg" }
];

const coffeeMenu = document.getElementById("coffee-menu");
const snackMenu = document.getElementById("snack-menu");
const selectedItemsBox = document.getElementById("selected-items");
const totalPriceBox = document.getElementById("total-price");
const discountPriceBox = document.getElementById("discount-price");
const grandTotalPriceBox = document.getElementById("grand-total-price");
const promoBox = document.getElementById("promo-box");
const orderForm = document.getElementById("order-form");
const successMessage = document.getElementById("success-message");
const receiptName = document.getElementById("receipt-name");
const receiptMethod = document.getElementById("receipt-method");
const receiptDate = document.getElementById("receipt-date");
const receiptItems = document.getElementById("receipt-items");
const receiptBonus = document.getElementById("receipt-bonus");
const receiptDiscount = document.getElementById("receipt-discount");
const receiptTotal = document.getElementById("receipt-total");
const printReceiptButton = document.getElementById("print-receipt");
const revealElements = document.querySelectorAll(".reveal-on-scroll");

function calculatePromo(total) {
  const bonus = [];
  let discount = 0;

  if (total > 75000) {
    bonus.push("Dapat bonus gantungan imut.");
  }

  if (total > 120000) {
    discount = 35000;
    bonus.push("Dapat diskon Rp 35.000.");
  }

  return {
    bonus,
    discount,
    grandTotal: Math.max(total - discount, 0)
  };
}

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
}

function createMenuItem(item, category) {
  const wrapper = document.createElement("label");
  wrapper.className = "menu-item";

  const image = document.createElement("img");
  image.className = "menu-item-image";
  image.src = item.image;
  image.alt = item.name;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.name = "menuItem";
  checkbox.value = item.name;
  checkbox.dataset.price = item.price;
  checkbox.dataset.category = category;

  const content = document.createElement("div");
  content.className = "menu-item-content";
  content.innerHTML = `<strong>${item.name}</strong><span>${item.description}</span>`;

  const price = document.createElement("div");
  price.className = "menu-price";
  price.textContent = formatRupiah(item.price);

  checkbox.addEventListener("change", () => {
    wrapper.classList.toggle("selected", checkbox.checked);
    updateSummary();
  });

  wrapper.append(image, checkbox, content, price);
  return wrapper;
}

function renderMenu() {
  coffeeItems.forEach((item) => coffeeMenu.appendChild(createMenuItem(item, "Kopi")));
  snackItems.forEach((item) => snackMenu.appendChild(createMenuItem(item, "Snack")));
}

function getSelectedItems() {
  return [...document.querySelectorAll('input[name="menuItem"]:checked')].map((input) => ({
    name: input.value,
    price: Number(input.dataset.price),
    category: input.dataset.category
  }));
}

function updateSummary() {
  const selectedItems = getSelectedItems();

  if (!selectedItems.length) {
    selectedItemsBox.textContent = "Belum ada menu dipilih.";
    totalPriceBox.textContent = "Rp 0";
    discountPriceBox.textContent = "Rp 0";
    grandTotalPriceBox.textContent = "Rp 0";
    promoBox.textContent = "Belum ada promo aktif.";
    return;
  }

  selectedItemsBox.innerHTML = selectedItems
    .map((item) => `<div>${item.category} - ${item.name} <strong>${formatRupiah(item.price)}</strong></div>`)
    .join("");

  const total = selectedItems.reduce((sum, item) => sum + item.price, 0);
  const promo = calculatePromo(total);
  totalPriceBox.textContent = formatRupiah(total);
  discountPriceBox.textContent = formatRupiah(promo.discount);
  grandTotalPriceBox.textContent = formatRupiah(promo.grandTotal);
  promoBox.innerHTML = promo.bonus.length
    ? promo.bonus.map((item) => `<div>${item}</div>`).join("")
    : "Belum ada promo aktif.";
}

function showReceipt({ customerName, paymentMethod, items }) {
  const now = new Date();
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const promo = calculatePromo(total);

  receiptName.textContent = customerName;
  receiptMethod.textContent = paymentMethod;
  receiptDate.textContent = now.toLocaleString("id-ID");
  receiptDiscount.textContent = formatRupiah(promo.discount);
  receiptTotal.textContent = formatRupiah(promo.grandTotal);

  receiptItems.innerHTML = items
    .map((item) => `
      <div class="receipt-items-item">
        <span>${item.name}</span>
        <strong>${formatRupiah(item.price)}</strong>
      </div>
    `)
    .join("");

  receiptBonus.innerHTML = promo.bonus.length
    ? promo.bonus.map((item) => `<p>${item}</p>`).join("")
    : "<p>Belum ada bonus atau promo.</p>";
}

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const customerName = document.getElementById("customerName").value.trim();
  const paymentMethod = document.getElementById("paymentMethod").value;
  const items = getSelectedItems();

  if (!customerName) {
    alert("Silakan isi nama pemesan terlebih dahulu.");
    return;
  }

  if (!items.length) {
    alert("Silakan pilih minimal satu menu.");
    return;
  }

  if (!paymentMethod) {
    alert("Silakan pilih metode pembayaran.");
    return;
  }

  successMessage.textContent = "Pembayaran Berhasil";
  successMessage.classList.add("show");
  showReceipt({ customerName, paymentMethod, items });
  successMessage.scrollIntoView({ behavior: "smooth", block: "center" });
});

printReceiptButton.addEventListener("click", () => {
  window.print();
});

function handleScrollReveal() {
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if (elementTop < windowHeight - 90) {
      element.classList.add("visible");
    }
  });
}

renderMenu();
updateSummary();
handleScrollReveal();

window.addEventListener("scroll", handleScrollReveal);
