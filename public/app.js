// ============================================================================
// REGLAS DE NEGOCIO DE PLANES FREE Y PREMIUM (Sección 5 y 6 de Especificación)
// ============================================================================
const PLAN_RULES = {
  FREE: {
    name: "Plan Free",
    maxImages: 3,
    maxVideos: 1,
    minVideoSec: 1,
    maxVideoSec: 5,
    featuredCarousel: false
  },
  PREMIUM: {
    name: "Plan Premium",
    maxImages: 5,
    maxVideos: 5,
    minVideoSec: 10,
    maxVideoSec: 15,
    featuredCarousel: true
  }
};

// ============================================================================
// DATOS SEMILLA DE AGUACHICA, CESAR (Para demostración inmediata)
// ============================================================================
const INITIAL_STATE = {
  currentActor: "guest", // guest | user | owner | admin
  loggedUser: { id: "u1", name: "María Fernanda Gómez (Cliente)" },
  managedRestaurantId: "r1",
  selectedCategory: "Todas",
  categories: ["Todas", "Carnes y Asados", "Comida Rápida", "Típica Costeña", "Pizzería", "Cafetería y Postres"],
  restaurants: [
    {
      id: "r1",
      name: "Brasas del Cesar",
      category: "Carnes y Asados",
      status: "PUBLICADO", // PUBLICADO | SUSPENDIDO
      plan: "PREMIUM",
      subStatus: "ACTIVA", // ACTIVA | VENCIDA
      subExpiry: "2026-12-31",
      address: "Calle 5 # 18-45, Centro, Aguachica",
      hours: "Lun a Dom: 11:30 AM - 10:30 PM",
      phone: "3154448899",
      whatsapp: "573154448899",
      instagram: "https://instagram.com",
      description: "Especialistas en punta de anca, churrasco al carbón y cortes madurados en el corazón de Aguachica.",
      images: [
        "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80"
      ],
      videos: [
        { id: "v1", title: "Parrilla en vivo fin de semana", durationSec: 12 },
        { id: "v2", title: "Preparación Punta de Anca", durationSec: 15 }
      ],
      menu: [
        { id: "m1", name: "Punta de Anca 350g", desc: "Acompañada de yuca al vapor, papa cocida y ensalada.", price: 42000 },
        { id: "m2", name: "Picada Morrocoyera (2 personas)", desc: "Lomo de res, cerdo, chorizo artesanal, patacón y queso costeño.", price: 58000 }
      ],
      offers: [
        { id: "o1", title: "2x1 en Limonada Cerezada con cualquier corte", discount: "PROMO PREMIUM", active: true }
      ],
      reviews: [
        { id: "rev1", userId: "u9", userName: "Andrés Quintero", rating: 5, comment: "Excelente término de la carne y atención muy rápida." },
        { id: "rev2", userId: "u1", userName: "María Fernanda Gómez (Cliente)", rating: 4, comment: "Muy buena sazón, el patacón con queso es delicioso." }
      ]
    },
    {
      id: "r2",
      name: "Sazón Morrocoyero",
      category: "Típica Costeña",
      status: "PUBLICADO",
      plan: "FREE",
      subStatus: "ACTIVA",
      subExpiry: "N/A",
      address: "Carrera 12 # 7-10, Barrio San Martín, Aguachica",
      hours: "Lun a Sáb: 7:00 AM - 4:00 PM",
      phone: "3102223344",
      whatsapp: "573102223344",
      instagram: "https://facebook.com",
      description: "Desayunos criollos, sancocho trifásico, mote de queso y almuerzos ejecutivos con sabor casero.",
      images: [
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
      ],
      videos: [
        { id: "v3", title: "Mote de queso recién hecho", durationSec: 5 }
      ],
      menu: [
        { id: "m3", name: "Mote de Queso Tradicional", desc: "Con arroz con coco, patacón y aguacate.", price: 22000 },
        { id: "m4", name: "Sancocho de Costilla", desc: "Porción grande con arroz blanco y ají casero.", price: 24000 }
      ],
      offers: [
        { id: "o2", title: "Jugo natural gratis en almuerzos antes de las 12:00 PM", discount: "OFERTA DÍA", active: true }
      ],
      reviews: [
        { id: "rev3", userId: "u8", userName: "Camilo Rangel", rating: 5, comment: "El mejor mote de queso de Aguachica." }
      ]
    },
    {
      id: "r3",
      name: "La Estación Burger & Pizza",
      category: "Comida Rápida",
      status: "PUBLICADO",
      plan: "PREMIUM",
      subStatus: "ACTIVA",
      subExpiry: "2026-11-30",
      address: "Calle 3 # 25-12, Avenida Kennedy, Aguachica",
      hours: "Mar a Dom: 5:00 PM - 11:45 PM",
      phone: "3209991122",
      whatsapp: "573209991122",
      instagram: "https://instagram.com",
      description: "Hamburguesas artesanales en pan brioche, perros calientes especiales y pizzas a la leña.",
      images: [
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
      ],
      videos: [
        { id: "v4", title: "Hamburguesa Doble Bacon al grill", durationSec: 14 }
      ],
      menu: [
        { id: "m5", name: "Burger Aguachica Doble Carne", desc: "300g de res artesanal, queso cheddar, tocineta y papas rústicas.", price: 29000 },
        { id: "m6", name: "Pizza Hawaiana Artesanal (8 porciones)", desc: "Masa madurada 48h, mozzarella y piña caramelizada.", price: 38000 }
      ],
      offers: [
        { id: "o3", title: "Combo Pareja: 2 Burgers + Papas + Gaseosa por $52.000", discount: "-20% HOY", active: true }
      ],
      reviews: []
    }
  ],
  applications: [
    {
      id: "app1",
      name: "Café & Postres La Quinta",
      category: "Cafetería y Postres",
      owner: "Laura Lobo",
      phone: "3147776655",
      address: "Calle 5 # 10-30, Aguachica",
      hours: "Lun a Sáb: 2:00 PM - 9:00 PM",
      description: "Café de origen, tortas frías, cheesecakes y malteadas.",
      status: "PENDIENTE"
    }
  ]
};

// ============================================================================
// ESTADO Y PERSISTENCIA EN LOCALSTORAGE
// ============================================================================
let state = loadState();

function loadState() {
  const saved = localStorage.getItem("localfood_aguachica_state");
  return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(INITIAL_STATE));
}

function saveState() {
  localStorage.setItem("localfood_aguachica_state", JSON.stringify(state)); // copia local (respaldo)
  syncChanges();                                                             // y envío a MongoDB
  updateHeaderAndNav();
}

// ============================================================================
// SINCRONIZACIÓN CON MONGODB (la API vive en el mismo dominio que la app)
// ============================================================================
const API_BASE = "";
let syncedSnapshot = {};
let apiOnline = false;

function takeSnapshot() {
  syncedSnapshot = {};
  state.restaurants.forEach(r => { syncedSnapshot["restaurants/" + r.id] = JSON.stringify(r); });
  state.applications.forEach(a => { syncedSnapshot["applications/" + a.id] = JSON.stringify(a); });
}

async function loadFromDB() {
  try {
    const res = await fetch(API_BASE + "/api/data", { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    state.restaurants = data.restaurants;
    state.applications = data.applications;
    apiOnline = true;
  } catch (err) {
    apiOnline = false;
    showToast("⚠️ Sin conexión al servidor: modo local");
  }
  takeSnapshot();
}

// Envía solo los documentos que cambiaron desde la última sincronización
function syncChanges() {
  if (!apiOnline) return;
  [["restaurants", state.restaurants], ["applications", state.applications]].forEach(([col, list]) => {
    list.forEach(doc => {
      const key = col + "/" + doc.id;
      const json = JSON.stringify(doc);
      if (syncedSnapshot[key] === json) return;
      syncedSnapshot[key] = json;
      fetch(`${API_BASE}/api/${col}/${doc.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: json
      }).then(r => { if (!r.ok) delete syncedSnapshot[key]; })      // el servidor respondió con error
        .catch(() => { delete syncedSnapshot[key]; });                 // sin conexión: se reintenta en el próximo cambio
    });
  });
}

async function resetDemoData() {
  localStorage.removeItem("localfood_aguachica_state");
  try { await fetch(API_BASE + "/api/reset", { method: "POST" }); } catch (e) {}
  state = JSON.parse(JSON.stringify(INITIAL_STATE));
  document.getElementById("roleSelect").value = "guest";
  await initApp();
  showToast("🔄 Datos de demostración restaurados.");
}

// ============================================================================
// INICIALIZACIÓN Y CONTROL DE ROLES (Sección 4 y 7 Matriz de Permisos)
// ============================================================================
async function initApp() {
  await loadFromDB();
  populateCategorySelect();
  updateHeaderAndNav();
  renderCategoryFilters();
  renderDirectory();
}

function changeActorRole(newRole) {
  state.currentActor = newRole;
  saveState();

  if (newRole === "owner") {
    switchView("owner");
  } else if (newRole === "admin") {
    switchView("admin");
  } else {
    switchView("directory");
  }
  showToast(`Rol activo: ${getRoleLabel(newRole)}`);
}

function changeManagedRestaurant(restId) {
  state.managedRestaurantId = restId;
  saveState();
  renderOwnerDashboard();
}

function getRoleLabel(role) {
  const map = {
    guest: "👤 Visitante",
    user: "🙋 Cliente",
    owner: "🍽️ Restaurante",
    admin: "🛡️ Administrador"
  };
  return map[role] || role;
}

function updateHeaderAndNav() {
  const navOwner = document.getElementById("nav-owner");
  const navAdmin = document.getElementById("nav-admin");
  const ownerSelect = document.getElementById("ownerRestaurantSelect");
  const userStatusBox = document.getElementById("userStatusBox");
  const adminBadge = document.getElementById("adminBadge");

  const pendingCount = state.applications.filter(a => a.status === "PENDIENTE").length;
  adminBadge.textContent = pendingCount;

  // Mostrar/ocultar pestañas según el actor (RBAC - RNF-06)
  navOwner.classList.toggle("hidden", state.currentActor !== "owner");
  ownerSelect.classList.toggle("hidden", state.currentActor !== "owner");
  navAdmin.classList.toggle("hidden", state.currentActor !== "admin");

  // Llenar selector de restaurante para probar el rol Usuario Restaurante
  ownerSelect.innerHTML = state.restaurants.map(r =>
    `<option value="${r.id}" ${r.id === state.managedRestaurantId ? "selected" : ""}>🍽️ ${r.name} (${r.plan})</option>`
  ).join("");

  // Estado visual de sesión
  if (state.currentActor === "guest") {
    userStatusBox.innerHTML = `<span>👤 Visitante</span> <button class="btn-secondary" onclick="quickLogin()">Iniciar sesión</button>`;
  } else if (state.currentActor === "user") {
    userStatusBox.innerHTML = `<span>🙋 <strong>${state.loggedUser.name.replace(" (Cliente)", "")}</strong></span>`;
  } else if (state.currentActor === "owner") {
    const rest = state.restaurants.find(r => r.id === state.managedRestaurantId);
    userStatusBox.innerHTML = `<span>🍽️ <strong>${rest ? rest.name : ""}</strong></span>`;
  } else if (state.currentActor === "admin") {
    userStatusBox.innerHTML = `<span>🛡️ <strong>Administrador</strong></span>`;
  }
}

function quickLogin() {
  document.getElementById("roleSelect").value = "user";
  changeActorRole("user");
}

function switchView(viewName) {
  ["directory", "apply", "owner", "admin"].forEach(v => {
    document.getElementById(`view-${v}`).classList.toggle("hidden", v !== viewName);
    const btn = document.getElementById(`nav-${v}`);
    if (btn) btn.classList.toggle("active", v === viewName);
  });

  if (viewName === "directory") renderDirectory();
  if (viewName === "owner") renderOwnerDashboard();
  if (viewName === "admin") renderAdminDashboard();
}

// ============================================================================
// VISTA 1: DIRECTORIO, FILTROS Y CARRUSEL PREMIUM (RF-01, RF-02, RF-13)
// ============================================================================
const CATEGORY_EMOJI = {
  "Todas": "🍴",
  "Carnes y Asados": "🥩",
  "Comida Rápida": "🍔",
  "Típica Costeña": "🍲",
  "Pizzería": "🍕",
  "Cafetería y Postres": "☕"
};

function renderCategoryFilters() {
  const container = document.getElementById("categoryFilters");
  container.innerHTML = state.categories.map(cat => `
    <button class="pill-btn ${state.selectedCategory === cat ? "active" : ""}" onclick="selectCategory('${cat}')">
      ${CATEGORY_EMOJI[cat] || "🍽️"} ${cat}
    </button>
  `).join("");
}

function selectCategory(cat) {
  state.selectedCategory = cat;
  renderCategoryFilters();
  renderDirectory();
}

function calculateAverageRating(reviews) {
  if (!reviews || reviews.length === 0) return "🆕 Nuevo";
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating), 0);
  return (sum / reviews.length).toFixed(1) + " ★";
}

function renderDirectory() {
  const query = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
  
  // 1. Renderizar Carrusel Destacado (Solo Restaurantes PUBLICADOS + PLAN PREMIUM + SUSCRIPCIÓN ACTIVA - RF-13)
  const carouselContainer = document.getElementById("premiumCarousel");
  const eligibleOffers = [];

  state.restaurants.forEach(r => {
    if (r.status === "PUBLICADO" && r.plan === "PREMIUM" && r.subStatus === "ACTIVA") {
      r.offers.filter(o => o.active).forEach(o => {
        eligibleOffers.push({ restaurant: r, offer: o });
      });
    }
  });

  if (eligibleOffers.length === 0) {
    carouselContainer.innerHTML = `<p class="text-muted">Sin ofertas por ahora 🙈</p>`;
  } else {
    carouselContainer.innerHTML = eligibleOffers.map(item => `
      <div class="offer-banner-card" onclick="openRestaurantModal('${item.restaurant.id}')">
        <div>
          <span class="offer-discount">${item.offer.discount}</span>
          <h3 style="margin-top:8px;">${item.offer.title}</h3>
        </div>
        <div class="text-muted">
          <strong>${item.restaurant.name}</strong> · ${CATEGORY_EMOJI[item.restaurant.category] || "🍽️"}
        </div>
      </div>
    `).join("");
  }

  // 2. Filtrar Restaurantes Publicados (RF-01 y RF-02)
  const published = state.restaurants.filter(r => {
    if (r.status !== "PUBLICADO") return false;
    const matchesCat = state.selectedCategory === "Todas" || r.category === state.selectedCategory;
    const matchesText = r.name.toLowerCase().includes(query) || r.description.toLowerCase().includes(query);
    return matchesCat && matchesText;
  });

  // Ordenar: Premium activo primero
  published.sort((a, b) => {
    const aPrem = a.plan === "PREMIUM" && a.subStatus === "ACTIVA" ? 1 : 0;
    const bPrem = b.plan === "PREMIUM" && b.subStatus === "ACTIVA" ? 1 : 0;
    return bPrem - aPrem;
  });

  document.getElementById("resultsCount").textContent = `${published.length} resultado(s)`;

  const grid = document.getElementById("restaurantGrid");
  if (published.length === 0) {
    grid.innerHTML = `<div class="card"><p class="text-muted">😕 No encontramos restaurantes con esa búsqueda.</p></div>`;
    return;
  }

  grid.innerHTML = published.map(r => {
    const isPremium = r.plan === "PREMIUM" && r.subStatus === "ACTIVA";
    const coverImg = r.images[0] || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80";
    return `
      <article class="restaurant-card">
        <div class="card-img-wrap">
          <img src="${coverImg}" alt="${r.name}" loading="lazy" />
          ${isPremium ? `<span class="card-plan-badge">⭐ Premium</span>` : ""}
        </div>
        <div class="card-body">
          <div>
            <div class="card-title-row">
              <h3>${r.name}</h3>
              <span class="rating-pill">${calculateAverageRating(r.reviews)}</span>
            </div>
            <p class="text-muted" style="margin:4px 0 8px;">${CATEGORY_EMOJI[r.category] || "🍽️"} ${r.category} · 📍 ${r.address}</p>
            <p class="card-desc">${r.description}</p>
          </div>
          <div>
            <p class="card-hours">🕒 ${r.hours}</p>
            <button class="btn-primary" onclick="openRestaurantModal('${r.id}')">🍽️ Ver menú y contacto</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// ============================================================================
// MODAL DE PERFIL, CONTACTO EXTERNO Y RESEÑAS (RF-03, RF-04, RF-06)
// ============================================================================
function openRestaurantModal(restId) {
  const r = state.restaurants.find(item => item.id === restId);
  if (!r) return;

  const isPremium = r.plan === "PREMIUM" && r.subStatus === "ACTIVA";
  const activeOffers = r.offers.filter(o => o.active);

  // Respetar límites visibles según el plan activo (Regla RN-04)
  const rules = isPremium ? PLAN_RULES.PREMIUM : PLAN_RULES.FREE;
  const visibleImages = r.images.slice(0, rules.maxImages);
  const visibleVideos = r.videos.slice(0, rules.maxVideos);

  const modalBody = document.getElementById("modalBody");
  modalBody.innerHTML = `
    <div>
      ${isPremium ? '<span class="tag-premium">⭐ Premium</span>' : ''}
      <h2 class="modal-title">${r.name}</h2>
      <p class="text-muted">${CATEGORY_EMOJI[r.category] || "🍽️"} ${r.category} · <strong>${calculateAverageRating(r.reviews)}</strong> (${r.reviews.length})</p>
      <p class="modal-desc">${r.description}</p>
      <!-- Galería Multimedia (Fotos y Videos cortos según plan - RF-11) -->
      <h3>📸 Fotos y videos</h3>
      <div class="media-gallery">
        ${visibleImages.map(img => `<img src="${img}" alt="Foto ${r.name}" />`).join("")}
        ${visibleVideos.map(v => `
          <div class="video-badge-card">
            <strong>🎬 ${v.title}</strong>
            <p class="text-muted">⏱️ ${v.durationSec} s</p>
          </div>
        `).join("")}
      </div>
      <p class="modal-info">📍 ${r.address}</p>
      <p class="modal-info">🕒 ${r.hours}</p>

      <!-- Botones de Redirección Externa (RF-04 - Sin carrito ni pedidos internos) -->
      <div class="contact-buttons-row">
        <a class="contact-link contact-wa" href="https://wa.me/${r.whatsapp}?text=Hola%20${encodeURIComponent(r.name)},%20vi%20su%20menú%20en%20LocalFood%20Aguachica" target="_blank" rel="noopener">
          💬 WhatsApp
        </a>
        <a class="contact-link contact-tel" href="tel:${r.phone}">
          📞 Llamar
        </a>
        <a class="contact-link contact-social" href="${r.instagram}" target="_blank" rel="noopener">
          🌐 Redes y web
        </a>
      </div>

      <hr style="border-color:var(--border-color); margin:16px 0;" />

      <!-- Ofertas Activas -->
      ${activeOffers.length > 0 ? `
        <h3>🔥 Ofertas</h3>
        <div class="menu-list">
          ${activeOffers.map(o => `
            <div class="menu-item" style="border:1px solid var(--primary-red);">
              <span><strong class="offer-chip">${o.discount}</strong> ${o.title}</span>
            </div>
          `).join("")}
        </div>
      ` : ""}

      <!-- Catálogo de Menú y Precios en COP (RF-03) -->
      <h3>🍽️ Menú</h3>
      <div class="menu-list">
        ${r.menu.length === 0 ? `<p class="text-muted">Aún sin platos 🍳</p>` : r.menu.map(m => `
          <div class="menu-item">
            <div>
              <strong>${m.name}</strong>
              <p class="text-muted menu-desc">${m.desc}</p>
            </div>
            <span class="price-tag">$${Number(m.price).toLocaleString("es-CO")}</span>
          </div>
        `).join("")}
      </div>

      

      <hr style="border-color:var(--border-color); margin:16px 0;" />

      <!-- Módulo de Calificaciones y Reseñas (RF-06) -->
      <h3>⭐ Reseñas</h3>
      ${renderReviewFormSection(r.id)}
      <div class="review-list">
        ${r.reviews.length === 0 ? `<p class="text-muted">Sé el primero en opinar ✍️</p>` : r.reviews.map(rev => `
          <div class="review-item">
            <div>
              <strong>${rev.userName}</strong> <span class="stars">${"★".repeat(rev.rating)}</span>
              <p class="review-text">${rev.comment}</p>
            </div>
            ${(state.currentActor === "user" && rev.userId === state.loggedUser.id) || state.currentActor === "admin" ? `
              <button class="btn-danger" onclick="deleteReview('${r.id}', '${rev.id}')" title="Eliminar reseña" aria-label="Eliminar reseña">🗑️</button>
            ` : ""}
          </div>
        `).join("")}
      </div>
    </div>
  `;

  document.getElementById("restaurantModal").classList.remove("hidden");
}

function renderReviewFormSection(restId) {
  if (state.currentActor === "guest") {
    return `
      <div class="card" style="background:var(--bg-surface); margin-top:10px;">
        <p class="text-muted">🔒 Inicia sesión como cliente para dejar tu reseña.</p>
        <button class="btn-secondary" style="margin-top:8px;" onclick="quickLogin(); openRestaurantModal('${restId}')">Iniciar sesión</button>
      </div>
    `;
  }
  if (state.currentActor === "owner") {
    return `<p class="text-muted" style="margin:8px 0;">🚫 Como restaurante no puedes calificar tu propio local.</p>`;
  }

  return `
    <form onsubmit="submitReview(event, '${restId}')" style="background:var(--bg-surface); padding:14px; border-radius:8px; margin-top:10px;">
      <div class="form-grid" style="margin:0 0 10px;">
        <div class="form-group">
          <label>⭐ Calificación</label>
          <select id="revRating" required>
            <option value="5">⭐⭐⭐⭐⭐ Excelente</option>
            <option value="4">⭐⭐⭐⭐ Muy bueno</option>
            <option value="3">⭐⭐⭐ Regular</option>
            <option value="2">⭐⭐ Malo</option>
            <option value="1">⭐ Pésimo</option>
          </select>
        </div>
        <div class="form-group">
          <label>💬 Tu comentario</label>
          <input type="text" id="revComment" required placeholder="Cuéntanos tu experiencia" />
        </div>
      </div>
      <button type="submit" class="btn-primary">Publicar reseña</button>
    </form>
  `;
}

function submitReview(e, restId) {
  e.preventDefault();
  const r = state.restaurants.find(item => item.id === restId);
  if (!r) return;

  const rating = Number(document.getElementById("revRating").value);
  const comment = document.getElementById("revComment").value.trim();

  // Si ya tenía reseña, la actualiza (Supuesto 8.1)
  const existingIdx = r.reviews.findIndex(rev => rev.userId === state.loggedUser.id);
  const reviewObj = {
    id: "rev_" + Date.now(),
    userId: state.loggedUser.id,
    userName: state.loggedUser.name,
    rating,
    comment
  };

  if (existingIdx >= 0) {
    r.reviews[existingIdx] = reviewObj;
    showToast("✏️ Reseña actualizada.");
  } else {
    r.reviews.unshift(reviewObj);
    showToast("⭐ Reseña publicada.");
  }

  saveState();
  openRestaurantModal(restId);
  renderDirectory();
}

function deleteReview(restId, reviewId) {
  const r = state.restaurants.find(item => item.id === restId);
  if (!r) return;
  r.reviews = r.reviews.filter(rev => rev.id !== reviewId);
  saveState();
  openRestaurantModal(restId);
  renderDirectory();
  showToast("🗑️ Reseña eliminada.");
}

function closeRestaurantModal() {
  document.getElementById("restaurantModal").classList.add("hidden");
}

function closeModalOnBg(e) {
  if (e.target.id === "restaurantModal") closeRestaurantModal();
}

// ============================================================================
// VISTA 2: SOLICITUD DE VINCULACIÓN "TENGO UN RESTAURANTE" (RF-07)
// ============================================================================
function populateCategorySelect() {
  const select = document.getElementById("appCategory");
  select.innerHTML = state.categories
    .filter(c => c !== "Todas")
    .map(c => `<option value="${c}">${c}</option>`)
    .join("");
}

function submitRestaurantApplication(e) {
  e.preventDefault();
  const newApp = {
    id: "app_" + Date.now(),
    name: document.getElementById("appName").value.trim(),
    category: document.getElementById("appCategory").value,
    owner: document.getElementById("appOwner").value.trim(),
    phone: document.getElementById("appPhone").value.trim(),
    address: document.getElementById("appAddress").value.trim(),
    hours: document.getElementById("appHours").value.trim(),
    description: document.getElementById("appDesc").value.trim(),
    status: "PENDIENTE"
  };

  state.applications.unshift(newApp);
  saveState();
  e.target.reset();
  showToast("📨 Solicitud enviada. Un administrador la revisará pronto.");
}

// ============================================================================
// VISTA 3: PANEL "MI RESTAURANTE" (RF-09 a RF-14)
// ============================================================================
function renderOwnerDashboard() {
  const container = document.getElementById("ownerDashboardContent");
  const r = state.restaurants.find(item => item.id === state.managedRestaurantId);
  if (!r) return;

  const isPremium = r.plan === "PREMIUM" && r.subStatus === "ACTIVA";
  const rules = isPremium ? PLAN_RULES.PREMIUM : PLAN_RULES.FREE;

  container.innerHTML = `
    <!-- Resumen de Suscripción y Cuotas (RF-11 y RF-14) -->
    <div class="card">
      <div class="section-title-row">
        <div>
          <h2>🏪 ${r.name}</h2>
          <p class="text-muted">${r.status === "PUBLICADO" ? "✅" : "⛔"} <strong>${r.status}</strong> · ${r.plan === "PREMIUM" ? "⭐" : "🆓"} <strong>${r.plan}</strong> (${r.subStatus})</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${!isPremium ? `
            <button class="btn-primary" style="width:auto;" onclick="upgradeRestaurantPlan('${r.id}')">⭐ Pasar a Premium</button>
          ` : `
            <button class="btn-danger" onclick="simulateExpiredSubscription('${r.id}')">⏳ Simular vencimiento</button>
          `}
        </div>
      </div>

      <div class="quota-grid">
        <div class="quota-box">
          <strong>🖼️ Fotos</strong>
          <p>${r.images.length} / ${rules.maxImages}</p>
        </div>
        <div class="quota-box">
          <strong>🎬 Videos</strong>
          <p>${r.videos.length} / ${rules.maxVideos}</p>
        </div>
        <div class="quota-box">
          <strong>⏱️ Duración</strong>
          <p>${isPremium ? "10 a 15 s" : "Máx. 5 s"}</p>
        </div>
        <div class="quota-box">
          <strong>🎠 Carrusel</strong>
          <p>${isPremium ? "✅ Incluido" : "🚫 No incluido"}</p>
        </div>
      </div>
    </div>

    <!-- Edición de Datos Generales y Contactos (RF-09) -->
    <div class="card">
      <h3>📋 Datos y contacto</h3>
      <form onsubmit="saveOwnerGeneralInfo(event, '${r.id}')">
        <div class="form-grid">
          <div class="form-group">
            <label>🏷️ Nombre</label>
            <input type="text" id="ownName" value="${r.name}" required />
          </div>
          <div class="form-group">
            <label>📍 Dirección</label>
            <input type="text" id="ownAddress" value="${r.address}" required />
          </div>
          <div class="form-group">
            <label>🕒 Horario</label>
            <input type="text" id="ownHours" value="${r.hours}" required />
          </div>
          <div class="form-group">
            <label>📞 Teléfono</label>
            <input type="text" id="ownPhone" value="${r.phone}" required />
          </div>
          <div class="form-group">
            <label>💬 WhatsApp (con 57)</label>
            <input type="text" id="ownWa" value="${r.whatsapp}" required />
          </div>
          <div class="form-group">
            <label>📝 Descripción</label>
            <input type="text" id="ownDesc" value="${r.description}" required />
          </div>
        </div>
        <button type="submit" class="btn-secondary">💾 Guardar</button>
      </form>
    </div>

    <!-- Gestión de Menú y Platos (RF-10) -->
    <div class="card">
      <h3>🍽️ Menú y precios</h3>
      <form onsubmit="addMenuItem(event, '${r.id}')">
        <div class="form-grid">
          <div class="form-group">
            <label>🍲 Plato</label>
            <input type="text" id="dishName" required placeholder="Ej. Churrasco Especial" />
          </div>
          <div class="form-group">
            <label>📝 Descripción</label>
            <input type="text" id="dishDesc" required placeholder="Ej. 300g con patacón y ensalada" />
          </div>
          <div class="form-group">
            <label>💲 Precio (COP)</label>
            <input type="number" id="dishPrice" min="1000" required placeholder="Ej. 35000" />
          </div>
        </div>
        <button type="submit" class="btn-secondary">➕ Agregar plato</button>
      </form>

      <div class="menu-list" style="margin-top:14px;">
        ${r.menu.map(m => `
          <div class="menu-item">
            <div><strong>${m.name}</strong> · <span class="price-tag">$${Number(m.price).toLocaleString("es-CO")}</span> <br/><small class="text-muted">${m.desc}</small></div>
            <button class="btn-danger" onclick="removeMenuItem('${r.id}', '${m.id}')" aria-label="Eliminar plato">🗑️</button>
          </div>
        `).join("")}
      </div>
    </div>

    <!-- Gestión de Galería Multimedia con Validación de Límites (RF-11) -->
    <div class="card">
      <h3>📸 Fotos y videos</h3>
      <div class="form-grid">
        <form onsubmit="addRestaurantImage(event, '${r.id}')">
          <div class="form-group">
            <label>🖼️ Foto por URL (${r.images.length}/${rules.maxImages})</label>
            <input type="url" id="newImgUrl" required placeholder="https://images.unsplash.com/..." />
          </div>
          <button type="submit" class="btn-secondary" style="margin-top:8px;">📤 Subir foto</button>
        </form>

        <form onsubmit="addRestaurantVideo(event, '${r.id}')">
          <div class="form-group">
            <label>🎬 Título del video (${r.videos.length}/${rules.maxVideos})</label>
            <input type="text" id="newVidTitle" required placeholder="Ej. Promo del fin de semana" />
          </div>
          <div class="form-group" style="margin-top:6px;">
            <label>⏱️ Segundos (${isPremium ? "10 a 15" : "máx. 5"})</label>
            <input type="number" id="newVidSec" min="1" max="60" required placeholder="${isPremium ? "Ej. 12" : "Ej. 5"}" />
          </div>
          <button type="submit" class="btn-secondary" style="margin-top:8px;">📤 Subir video</button>
        </form>
      </div>

      <div class="media-gallery">
        ${r.images.map((img, idx) => `
          <div>
            <img src="${img}" alt="Imagen" />
            <button class="btn-danger" style="width:100%; margin-top:4px;" onclick="removeRestaurantImage('${r.id}', ${idx})">🗑️ Borrar</button>
          </div>
        `).join("")}
        ${r.videos.map(v => `
          <div class="video-badge-card">
            <strong>🎬 ${v.title}</strong>
            <p class="text-muted">⏱️ ${v.durationSec} s</p>
            <button class="btn-danger" style="margin-top:6px;" onclick="removeRestaurantVideo('${r.id}', '${v.id}')">🗑️ Borrar</button>
          </div>
        `).join("")}
      </div>
    </div>

    <!-- Gestión de Ofertas Comerciales (RF-12) -->
    <div class="card">
      <h3>🔥 Ofertas</h3>
      <form onsubmit="addRestaurantOffer(event, '${r.id}')">
        <div class="form-grid">
          <div class="form-group">
            <label>🏷️ Etiqueta (2x1, -15%)</label>
            <input type="text" id="offTag" required placeholder="Ej. 2x1 JUEVES" />
          </div>
          <div class="form-group">
            <label>📝 Descripción</label>
            <input type="text" id="offTitle" required placeholder="Ej. 2x1 en hamburguesas de 6 a 8 pm" />
          </div>
        </div>
        <button type="submit" class="btn-secondary">➕ Crear oferta</button>
      </form>
      <div class="menu-list" style="margin-top:12px;">
        ${r.offers.map(o => `
          <div class="menu-item">
            <div><strong class="offer-chip">${o.discount}</strong> ${o.title} ${o.active ? "🟢" : "⚪"}</div>
            <button class="btn-secondary" onclick="toggleOfferState('${r.id}', '${o.id}')">${o.active ? "⏸️ Pausar" : "▶️ Activar"}</button>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function saveOwnerGeneralInfo(e, restId) {
  e.preventDefault();
  const r = state.restaurants.find(item => item.id === restId);
  r.name = document.getElementById("ownName").value.trim();
  r.address = document.getElementById("ownAddress").value.trim();
  r.hours = document.getElementById("ownHours").value.trim();
  r.phone = document.getElementById("ownPhone").value.trim();
  r.whatsapp = document.getElementById("ownWa").value.trim();
  r.description = document.getElementById("ownDesc").value.trim();
  saveState();
  renderOwnerDashboard();
  showToast("💾 Datos actualizados.");
}

function addMenuItem(e, restId) {
  e.preventDefault();
  const r = state.restaurants.find(item => item.id === restId);
  const price = Number(document.getElementById("dishPrice").value);
  if (price <= 0) {
    showToast("El precio debe ser mayor a cero.");
    return;
  }
  r.menu.push({
    id: "m_" + Date.now(),
    name: document.getElementById("dishName").value.trim(),
    desc: document.getElementById("dishDesc").value.trim(),
    price
  });
  saveState();
  renderOwnerDashboard();
  showToast("🍲 Plato agregado.");
}

function removeMenuItem(restId, dishId) {
  const r = state.restaurants.find(item => item.id === restId);
  r.menu = r.menu.filter(m => m.id !== dishId);
  saveState();
  renderOwnerDashboard();
}

function addRestaurantImage(e, restId) {
  e.preventDefault();
  const r = state.restaurants.find(item => item.id === restId);
  const isPremium = r.plan === "PREMIUM" && r.subStatus === "ACTIVA";
  const rules = isPremium ? PLAN_RULES.PREMIUM : PLAN_RULES.FREE;

  if (r.images.length >= rules.maxImages) {
    showToast(`⛔ Límite alcanzado: Tu ${rules.name} permite máx. ${rules.maxImages} fotos.`);
    return;
  }

  r.images.push(document.getElementById("newImgUrl").value.trim());
  saveState();
  renderOwnerDashboard();
  showToast("🖼️ Foto cargada.");
}

function removeRestaurantImage(restId, idx) {
  const r = state.restaurants.find(item => item.id === restId);
  r.images.splice(idx, 1);
  saveState();
  renderOwnerDashboard();
}

function addRestaurantVideo(e, restId) {
  e.preventDefault();
  const r = state.restaurants.find(item => item.id === restId);
  const isPremium = r.plan === "PREMIUM" && r.subStatus === "ACTIVA";
  const rules = isPremium ? PLAN_RULES.PREMIUM : PLAN_RULES.FREE;

  if (r.videos.length >= rules.maxVideos) {
    showToast(`⛔ Límite alcanzado: Tu ${rules.name} permite máx. ${rules.maxVideos} video(s).`);
    return;
  }

  const durationSec = Number(document.getElementById("newVidSec").value);
  if (durationSec < rules.minVideoSec || durationSec > rules.maxVideoSec) {
    showToast(`⛔ Duración no válida: en ${rules.name} el video dura de ${rules.minVideoSec} a ${rules.maxVideoSec} s.`);
    return;
  }

  r.videos.push({
    id: "v_" + Date.now(),
    title: document.getElementById("newVidTitle").value.trim(),
    durationSec
  });
  saveState();
  renderOwnerDashboard();
  showToast("🎬 Video cargado.");
}

function removeRestaurantVideo(restId, vidId) {
  const r = state.restaurants.find(item => item.id === restId);
  r.videos = r.videos.filter(v => v.id !== vidId);
  saveState();
  renderOwnerDashboard();
}

function addRestaurantOffer(e, restId) {
  e.preventDefault();
  const r = state.restaurants.find(item => item.id === restId);
  r.offers.push({
    id: "o_" + Date.now(),
    discount: document.getElementById("offTag").value.trim().toUpperCase(),
    title: document.getElementById("offTitle").value.trim(),
    active: true
  });
  saveState();
  renderOwnerDashboard();
  showToast("🔥 Oferta creada y activa.");
}

function toggleOfferState(restId, offerId) {
  const r = state.restaurants.find(item => item.id === restId);
  const offer = r.offers.find(o => o.id === offerId);
  if (offer) offer.active = !offer.active;
  saveState();
  renderOwnerDashboard();
}

function upgradeRestaurantPlan(restId) {
  const r = state.restaurants.find(item => item.id === restId);
  r.plan = "PREMIUM";
  r.subStatus = "ACTIVA";
  r.subExpiry = "2026-12-31";
  saveState();
  renderOwnerDashboard();
  showToast(`🎉 ¡${r.name} ya es Premium! Sus ofertas están en el carrusel.`);
}

function simulateExpiredSubscription(restId) {
  const r = state.restaurants.find(item => item.id === restId);
  r.plan = "FREE";
  r.subStatus = "VENCIDA";
  saveState();
  renderOwnerDashboard();
  showToast(`⚠️ Suscripción vencida: ${r.name} vuelve al plan Free.`);
}

// ============================================================================
// VISTA 4: PANEL ADMINISTRADOR (RF-08 y RF-15)
// ============================================================================
function renderAdminDashboard() {
  const container = document.getElementById("adminDashboardContent");

  container.innerHTML = `
    <!-- Bandeja de Solicitudes de Vinculación (RF-08) -->
    <div class="card">
      <h2>📥 Solicitudes</h2>
      <p class="text-muted">Revisa y aprueba los restaurantes nuevos.</p>
      <table class="admin-table">
        <thead>
          <tr>
            <th>Restaurante</th>
            <th>Contacto</th>
            <th>Estado</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          ${state.applications.length === 0 ? `<tr><td colspan="4">Sin solicitudes 📭</td></tr>` : state.applications.map(app => `
            <tr>
              <td class="cell-wrap"><strong>${app.name}</strong><br/><small class="text-muted">${app.category} · ${app.address}</small></td>
              <td>${app.owner}<br/><small class="text-muted">📱 ${app.phone}</small></td>
              <td>${{ PENDIENTE: "⏳", APROBADA: "✅", RECHAZADA: "❌" }[app.status] || ""} ${app.status}</td>
              <td>
                ${app.status === "PENDIENTE" ? `
                  <button class="btn-success" onclick="approveApplication('${app.id}')">✅ Aprobar</button>
                  <button class="btn-danger" onclick="rejectApplication('${app.id}')">❌ Rechazar</button>
                ` : `<span class="text-muted">Lista ✔️</span>`}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>

    <!-- Gestión de Restaurantes Publicados / Suspendidos y Planes (RF-15) -->
    <div class="card">
      <h2>🏪 Restaurantes</h2>
      <table class="admin-table">
        <thead>
          <tr>
            <th>Restaurante</th>
            <th>Plan</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${state.restaurants.map(r => `
            <tr>
              <td class="cell-wrap"><strong>${r.name}</strong><br/><small class="text-muted">${r.category}</small></td>
              <td>${r.plan === "PREMIUM" ? "⭐" : "🆓"} ${r.plan}<br/><small class="text-muted">${r.subStatus}</small></td>
              <td><strong>${r.status === "PUBLICADO" ? "✅" : "⛔"} ${r.status}</strong></td>
              <td style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="btn-secondary" onclick="toggleRestaurantStatus('${r.id}')">
                  ${r.status === "PUBLICADO" ? "⏸️ Suspender" : "▶️ Reactivar"}
                </button>
                <button class="btn-secondary" onclick="toggleAdminPlan('${r.id}')">
                  🔄 A ${r.plan === "PREMIUM" ? "FREE" : "PREMIUM"}
                </button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function approveApplication(appId) {
  const app = state.applications.find(a => a.id === appId);
  if (!app) return;
  app.status = "APROBADA";

  const newRest = {
    id: "r_" + Date.now(),
    name: app.name,
    category: app.category,
    status: "PUBLICADO",
    plan: "FREE",
    subStatus: "ACTIVA",
    subExpiry: "N/A",
    address: app.address,
    hours: app.hours,
    phone: app.phone,
    whatsapp: "57" + app.phone,
    instagram: "https://instagram.com",
    description: app.description,
    images: ["https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80"],
    videos: [],
    menu: [],
    offers: [],
    reviews: []
  };

  state.restaurants.push(newRest);
  saveState();
  renderAdminDashboard();
  showToast(`✅ Restaurante "${app.name}" aprobado y publicado.`);
}

function rejectApplication(appId) {
  const app = state.applications.find(a => a.id === appId);
  if (!app) return;
  app.status = "RECHAZADA";
  saveState();
  renderAdminDashboard();
  showToast(`Solicitud de "${app.name}" rechazada.`);
}

function toggleRestaurantStatus(restId) {
  const r = state.restaurants.find(item => item.id === restId);
  r.status = r.status === "PUBLICADO" ? "SUSPENDIDO" : "PUBLICADO";
  saveState();
  renderAdminDashboard();
  showToast(`${r.name}: ${r.status}.`);
}

function toggleAdminPlan(restId) {
  const r = state.restaurants.find(item => item.id === restId);
  if (r.plan === "PREMIUM") {
    r.plan = "FREE";
    r.subStatus = "VENCIDA";
  } else {
    r.plan = "PREMIUM";
    r.subStatus = "ACTIVA";
  }
  saveState();
  renderAdminDashboard();
  showToast(`Plan de ${r.name} actualizado a ${r.plan}.`);
}

// ============================================================================
// UTILIDAD DE NOTIFICACIONES
// ============================================================================
function showToast(msg) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 3800);
}

// Iniciar aplicación al cargar el DOM
document.addEventListener("DOMContentLoaded", initApp);
