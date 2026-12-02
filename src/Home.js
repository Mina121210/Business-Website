import { AllProperties } from "./AllProperties.js";
import { navigateWithLoader } from "./navigation.js";

// Display the featured properties on the home page.
const featuredRow = document.getElementById("featuredRow");

if (featuredRow) {
  const featuredProperties = AllProperties.slice(0, 3);

  featuredRow.innerHTML = featuredProperties.map(function (property) {
    return `
      <div class="col-md-4">
        <div
          class="property-card border card rounded-4 overflow-hidden h-100"
          data-property-id="${property.id}"
          style="cursor: pointer;"
        >
          <div class="position-relative">
            <img
              src="${property.image}"
              alt="${property.title}"
              class="w-100 object-fit-cover"
              style="height: 210px;"
              loading="lazy"
            >

            <span
              class="position-absolute top-0 start-0 m-3 ${
                property.status === "For Rent" ? "bg-success" : "bg-dark"
              } text-white small fw-semibold px-2 py-1 rounded"
            >
              ${property.status}
            </span>
          </div>

          <div class="card-body p-3">
            <h6 class="fw-bold mb-1">${property.title}</h6>

            <div class="d-flex justify-content-between align-items-center mb-3">
              <p class="text-secondary small mb-1 mt-1">
                <i class="fas fa-map-marker-alt"></i>
                ${property.location}
              </p>

              <p class="gold fw-bold mb-0">
                ${property.priceDisplay}
              </p>
            </div>

            <div class="border-top pt-2 mt-2">
              <div class="row g-2">
                <div class="col-auto small text-secondary">
                  <i class="fas fa-bed"></i>
                  ${property.beds} Beds
                </div>
                <div class="col-auto small text-secondary">
                  <i class="fas fa-bath"></i>
                  ${property.baths} Baths
                </div>
                <div class="col-auto small text-secondary">
                  <i class="fas fa-vector-square"></i>
                  ${property.area}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  featuredRow.addEventListener("click", function (event) {
    const propertyCard = event.target.closest("[data-property-id]");

    if (!propertyCard || !featuredRow.contains(propertyCard)) {
      return;
    }

    const propertyId = propertyCard.dataset.propertyId;
    const detailsUrl = "./src/PropertyDetails.html?id=" + encodeURIComponent(propertyId) + "&returnTo=" + encodeURIComponent("/src/OurProperties.html");

    navigateWithLoader(detailsUrl);
  });
}

// Search the properties using the selected filters.
const searchButton = document.getElementById("searchBtn");

if (searchButton) {
  searchButton.addEventListener("click", function (event) {
    event.preventDefault();

    const location = document.getElementById("filterLocation").value;
    const type = document.getElementById("filterType").value;
    const price = document.getElementById("filterPrice").value;
    const status = document.getElementById("filterStatus").value;

    if (!location || !type || !price || !status) {
      window.alert(
        "Please select all filters: Location, Type, Price, and Status before searching."
      );
      return;
    }

    const searchParameters = new URLSearchParams({
      location: location,
      type: type,
      price: price,
      status: status
    });

    navigateWithLoader("./src/OurProperties.html?" + searchParameters.toString());
  });
}

// Reset all home page filters.
const resetButton = document.getElementById("resetFilters");

if (resetButton) {
  resetButton.addEventListener("click", function () {
    document.getElementById("filterLocation").selectedIndex = 0;
    document.getElementById("filterType").selectedIndex = 0;
    document.getElementById("filterPrice").selectedIndex = 0;
    document.getElementById("filterStatus").selectedIndex = 0;
  });
}

// Scroll to the featured properties section.
const exploreLinks = document.querySelectorAll('a[href="#featured"]');
const featuredSection = document.getElementById("featured");

if (featuredSection) {
  exploreLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      featuredSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });
}