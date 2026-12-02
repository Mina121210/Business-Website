import "./navigation.js";

import { AllProperties } from "./AllProperties.js";

// Read the selected property ID from the page URL.
const searchParameters = new URLSearchParams(window.location.search);
const propertyId = Number(searchParameters.get("id"));
const requestedReturnUrl = searchParameters.get("returnTo");
const propertiesBackLink = document.getElementById("backToProperties");

if (propertiesBackLink && requestedReturnUrl) {
  try {
    const returnUrl = new URL(requestedReturnUrl, window.location.href);
    const isPropertiesPage = returnUrl.pathname.endsWith("/src/OurProperties.html");

    if (returnUrl.origin === window.location.origin && isPropertiesPage) {
      propertiesBackLink.href = returnUrl.pathname + returnUrl.search + returnUrl.hash;
    }
  } catch (error) {
    // Keep the default Properties link when the return URL is invalid.
  }
}

const selectedProperty = AllProperties.find(function (property) {
  return property.id === propertyId;
});

// Page elements used to display the property information.
const propertyElements = {
  breadcrumb: document.getElementById("bcTitle"),
  title: document.getElementById("propTitle"),
  location: document.getElementById("propLoc"),
  description: document.getElementById("propDesc"),
  beds: document.getElementById("statBeds"),
  baths: document.getElementById("statBaths"),
  area: document.getElementById("statArea"),
  type: document.getElementById("statType"),
  gallery: document.getElementById("galleryRow"),
  amenities: document.getElementById("amenitiesList")
};

// Render the selected property or a clear not-found state.
function renderPropertyDetails(property) {
  if (!property) {
    document.title = "DreamHome - Property Not Found";

    if (propertyElements.title) {
      propertyElements.title.textContent = "Property not found";
    }

    if (propertyElements.breadcrumb) {
      propertyElements.breadcrumb.textContent = "Property not found";
    }

    if (propertyElements.description) {
      propertyElements.description.textContent =
        "The requested property could not be found. Please return to all properties and choose another listing.";
    }

    if (propertyElements.gallery) {
      propertyElements.gallery.innerHTML = "";
    }

    if (propertyElements.amenities) {
      propertyElements.amenities.innerHTML = "";
    }

    return;
  }

  propertyElements.breadcrumb.textContent = property.title || "";
  propertyElements.title.textContent = property.title || "";
  propertyElements.location.textContent = property.location || "";
  propertyElements.description.textContent = property.description || "";
  propertyElements.beds.textContent = property.beds ?? "";
  propertyElements.baths.textContent = property.baths ?? "";
  propertyElements.area.textContent = property.area || "";
  propertyElements.type.textContent = property.type || "";

  document.title = "DreamHome - " + (property.title || "Property Details");

  const propertyImages = Array.isArray(property.images) ? property.images : [];

  propertyElements.gallery.innerHTML = propertyImages.map(function (image) {
    return `
      <div class="col-6 col-md-3">
        <div class="gallery-photo">
          <img
            src="${image}"
            alt="${property.title || "Property"}"
            loading="lazy"
          >
        </div>
      </div>
    `;
  }).join("");

  const propertyAmenities = Array.isArray(property.amenities)
    ? property.amenities
    : [];

  propertyElements.amenities.innerHTML = propertyAmenities.map(function (amenity) {
    return `
      <li>
        <i class="bi bi-check-circle-fill"></i>
        ${amenity}
      </li>
    `;
  }).join("");
}

renderPropertyDetails(selectedProperty);