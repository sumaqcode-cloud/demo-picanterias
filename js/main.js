/* =========================================================
   Picantería La Campiña — Main JS
   Carga la configuración central y actualiza el DOM.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    if (typeof window.siteConfig === "undefined") {
        console.warn("site-config.js no se ha cargado correctamente.");
        return;
    }

    const config = window.siteConfig;

    // --- Actualizar datos de contacto ---
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        link.href = `https://wa.me/${config.contact.whatsapp}`;
    });

    const phoneLinks = document.querySelectorAll('a[href*="tel"]');
    phoneLinks.forEach(link => {
        link.href = `tel:${config.contact.phone}`;
    });

    // --- Actualizar texto de ubicación ---
    const locationDetails = document.querySelectorAll(".location-details .detail p");
    if (locationDetails.length > 0) {
        locationDetails[0].textContent = config.contact.address;
        locationDetails[1].innerHTML = `${config.schedule.days}<br>${config.schedule.hours}`;
    }

    // --- Actualizar redes sociales ---
    const socialLinks = document.querySelectorAll(".footer-social a");
    socialLinks.forEach(link => {
        const platform = link.getAttribute("aria-label").toLowerCase();
        const url = config.social[platform];
        if (url) {
            link.href = url;
        } else {
            link.style.display = "none";
        }
    });

    // --- Actualizar año actual en el footer ---
    const footerYear = document.querySelector(".footer-bottom p");
    if (footerYear) {
        footerYear.innerHTML = `© ${new Date().getFullYear()} ${config.business.name}. Negocio ficticio de demostración.`;
    }

    // --- Renderizar la carta desde la configuración ---
    renderMenu(config.menu);

    // --- Renderizar las especialidades ---
    renderSpecialties(config.specialties);

    // --- Renderizar la galería ---
    renderGallery(config.gallery);

    // --- Renderizar "Más que una comida" ---
    renderMoreThanFood(config.moreThanFood);
});

/* --- Funciones de renderizado --- */

function renderMenu(menuConfig) {
    const menuContainer = document.querySelector(".menu-category");
    if (!menuContainer || !menuConfig.categories) return;

    // Limpiar contenido existente
    menuContainer.innerHTML = "";

    menuConfig.categories.forEach(category => {
        const categoryDiv = document.createElement("div");
        categoryDiv.className = "menu-category";

        const categoryTitle = document.createElement("h3");
        categoryTitle.textContent = category.name;
        categoryDiv.appendChild(categoryTitle);

        const gridDiv = document.createElement("div");
        gridDiv.className = "menu-grid";

        category.items.forEach(item => {
            const article = document.createElement("article");
            article.className = "menu-item";

            const name = document.createElement("h4");
            name.textContent = item.name;
            article.appendChild(name);

            const desc = document.createElement("p");
            desc.textContent = item.description;
            article.appendChild(desc);

            const price = document.createElement("span");
            price.className = "item-price";
            price.textContent = item.price ? `S/ ${item.price}` : "Consultar precio";
            article.appendChild(price);

            gridDiv.appendChild(article);
        });

        categoryDiv.appendChild(gridDiv);
        menuContainer.parentNode.insertBefore(categoryDiv, menuContainer.nextSibling);
    });

    // Eliminar el contenedor original vacío
    menuContainer.remove();
}

function renderSpecialties(specialties) {
    const grid = document.querySelector(".specialties-grid");
    if (!grid || !specialties) return;

    grid.innerHTML = "";

    specialties.forEach(dish => {
        const article = document.createElement("article");
        article.className = "dish-card";

        const imageDiv = document.createElement("div");
        imageDiv.className = "dish-image";

        const img = document.createElement("img");
        img.src = dish.image;
        img.alt = dish.name;
        imageDiv.appendChild(img);

        const contentDiv = document.createElement("div");
        contentDiv.className = "dish-content";

        const title = document.createElement("h3");
        title.textContent = dish.name;
        contentDiv.appendChild(title);

        const desc = document.createElement("p");
        desc.textContent = dish.description;
        contentDiv.appendChild(desc);

        contentDiv.appendChild(imageDiv);
        article.appendChild(contentDiv);
        grid.appendChild(article);
    });
}

function renderGallery(galleryConfig) {
    const grid = document.querySelector(".gallery-grid");
    if (!grid || !galleryConfig.images) return;

    grid.innerHTML = "";

    galleryConfig.images.forEach(image => {
        const figure = document.createElement("figure");
        figure.className = "gallery-item";

        const img = document.createElement("img");
        img.src = image.src;
        img.alt = image.alt;
        figure.appendChild(img);

        grid.appendChild(figure);
    });
}

function renderMoreThanFood(moreThanFoodConfig) {
    const featuresContainer = document.querySelector(".experience-features");
    if (!featuresContainer || !moreThanFoodConfig.features) return;

    featuresContainer.innerHTML = "";

    moreThanFoodConfig.features.forEach(feature => {
        const article = document.createElement("article");
        article.className = "feature-card";

        const title = document.createElement("h3");
        title.textContent = feature.title;
        article.appendChild(title);

        const desc = document.createElement("p");
        desc.textContent = feature.description;
        article.appendChild(desc);

        featuresContainer.appendChild(article);
    });
}