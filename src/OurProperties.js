import { AllProperties } from "./AllProperties.js";
import { navigateWithLoader } from "./navigation.js";

/* === Properties Configuration === */

const PER_PAGE = 9;

let filteredProperties = [...AllProperties];
let currentPage = 1;

const propertiesGrid = document.getElementById("propertiesGrid");
const noResults = document.getElementById("noResults");
const resultsMeta = document.getElementById("resultsMeta");
const pagination = document.getElementById("pagination");
const sortSelect = document.getElementById("sortSelect");

/* === Read URL Filters === */

const urlParams = new URLSearchParams(window.location.search);

const filters = {
  location: urlParams.get("location") || "",
  type: urlParams.get("type") || "",
  price: urlParams.get("price") || "",
  status: urlParams.get("status") || ""
};

/* === Apply Properties Filters === */

function applyFilters() {
  filteredProperties = AllProperties.filter(function (property) {
    if (filters.location && property.city !== filters.location) {
      return false;
    }

    if (filters.type && property.type !== filters.type) {
      return false;
    }

    if (filters.status && property.status !== filters.status) {
      return false;
    }

    if (filters.price === "under") {
      if (property.status === "For Sale" && property.price >= 400000) {
        return false;
      }
    }

    if (filters.price === "above") {
      if (property.status === "For Rent" || property.price < 400000) {
        return false;
      }
    }

    return true;
  });
}

/* === Sort Properties === */

function applySort() {
  if (!sortSelect) {
    return;
  }

  const sortValue = sortSelect.value;

  if (sortValue === "priceAsc") {
    filteredProperties.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (sortValue === "priceDesc") {
    filteredProperties.sort(function (a, b) {
      return b.price - a.price;
    });
  } else {
    filteredProperties.sort(function (a, b) {
      return b.id - a.id;
    });
  }

  currentPage = 1;
  renderProperties();
}

/* === Render Property Cards === */

function renderPropertyCards(properties) {
  return properties.map(function (property) {
    return `
      <div class="col-md-6 col-lg-4">
        <div
          class="property-card"
          data-property-id="${property.id}"
        >
          <div class="property-img-wrap">
            <img
              src="${property.image}"
              alt="${property.title}"
              loading="lazy"
            >

            <span class="badge-status ${
              property.status === "For Rent" ? "rent" : ""
            }">
              ${property.status}
            </span>
          </div>

          <div class="property-body">

            <a
              href="./PropertyDetails.html?id=${encodeURIComponent(property.id)}&returnTo=${encodeURIComponent(window.location.pathname + window.location.search)}"
              class="property-title"
              data-property-link
            >
              ${property.title}
            </a>

            <div class="d-flex justify-content-between align-items-center mb-2">

              <span class="property-loc">
                <i class="bi bi-geo-alt-fill"></i>
                ${property.location}
              </span>

              <span class="property-price">
                ${property.priceDisplay}
              </span>

            </div>

            <div class="property-stats">

              <span>
                <i class="bi bi-rulers"></i>
                ${property.beds} Beds
              </span>

              <span>
                <i class="bi bi-droplet"></i>
                ${property.baths} Baths
              </span>

              <span>
                <i class="bi bi-aspect-ratio"></i>
                ${property.area}
              </span>

            </div>

          </div>
        </div>
      </div>
    `;
  }).join("");
}

/* === Render Pagination === */

function renderPagination(totalPages) {
  if (!pagination) {
    return;
  }

  let paginationHTML = "";

  for (let page = 1; page <= totalPages; page++) {
    paginationHTML += `
      <li class="page-item ${page === currentPage ? "active" : ""}">
        <a
          class="page-link"
          href="#"
          data-page="${page}"
        >
          ${page}
        </a>
      </li>
    `;
  }

  if (currentPage < totalPages) {
    paginationHTML += `
      <li class="page-item">
        <a
          class="page-link"
          href="#"
          data-page="${currentPage + 1}"
          aria-label="Next page"
        >
          <i class="bi bi-chevron-right"></i>
        </a>
      </li>
    `;
  }

  pagination.innerHTML = paginationHTML;
}

/* === Render Properties === */

function renderProperties() {
  if (!propertiesGrid || !noResults || !resultsMeta) {
    return;
  }

  const total = filteredProperties.length;
  const totalPages = Math.ceil(total / PER_PAGE);
  const start = (currentPage - 1) * PER_PAGE;

  if (total === 0) {
    propertiesGrid.innerHTML = "";
    noResults.style.display = "block";
    resultsMeta.textContent = "Showing 0 of 0";

    if (pagination) {
      pagination.innerHTML = "";
    }

    return;
  }

  currentPage = Math.min(currentPage, totalPages);

  const pageItems = filteredProperties.slice(
    start,
    start + PER_PAGE
  );

  const from = start + 1;
  const to = Math.min(start + PER_PAGE, total);

  resultsMeta.textContent = `Showing ${from}–${to} of ${total}`;

  noResults.style.display = "none";

  propertiesGrid.innerHTML = renderPropertyCards(pageItems);

  renderPagination(totalPages);
}

/* === Pagination Events === */

if (pagination) {
  pagination.addEventListener("click", function (event) {
    const pageLink = event.target.closest("[data-page]");

    if (!pageLink) {
      return;
    }

    event.preventDefault();

    currentPage = Number(pageLink.dataset.page);

    renderProperties();

    const sectionHeading = document.querySelector(".section-eyebrow");

    if (sectionHeading) {
      sectionHeading.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
}

/* === Property Navigation === */

if (propertiesGrid) {
  propertiesGrid.addEventListener("click", function (event) {
    const propertyLink = event.target.closest("[data-property-link]");
    const propertyCard = event.target.closest("[data-property-id]");

    if (!propertyCard) {
      return;
    }

    if (propertyLink) {
      event.preventDefault();
    }

    const propertyId = propertyCard.dataset.propertyId;
    const detailsUrl = "./PropertyDetails.html?id=" + encodeURIComponent(propertyId);

    navigateWithLoader(detailsUrl);
  });
}

/* === Sort Event === */

if (sortSelect) {
  sortSelect.addEventListener("change", applySort);
}

/* === Initialize Properties Page === */

applyFilters();
renderProperties();