"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* =================================
        PRODUCT COLLECTION ELEMENTS
    ================================= */

    const productGrid =
        document.querySelector("#product-grid");

    if (!productGrid) return;

    // All products
    const products = Array.from(
        productGrid.querySelectorAll("[data-product]")
    );

    const categoryButtons = Array.from(
        document.querySelectorAll(
            ".collection-category-button"
        )
    );

    const availabilityFilter =
        document.querySelector("#filter-availability");

    const priceFilter =
        document.querySelector("#filter-price");

    const colourFilter =
        document.querySelector("#filter-colour");

    const materialFilter =
        document.querySelector("#filter-material");

    const sortSelect =
        document.querySelector("#sort-products");

    const productCount =
        document.querySelector("#product-count");

    const emptyMessage =
        document.querySelector("#collection-empty");

    const resetButton =
        document.querySelector("#reset-filters");


    /* =================================
        INITIAL PRODUCT STATE
    ================================= */

    let activeCategory = "all";


    /* =================================
        CATEGORY BUTTON STATE
    ================================= */

    function updateCategoryButtons() {

        categoryButtons.forEach(button => {

            const isActive =
                button.dataset.category === activeCategory;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

    }


    /* =================================
        PRICE FILTER
    ================================= */

    function matchesPrice(price, range) {

        switch (range) {

            case "under-100":
                return price < 100;

            case "100-250":
                return price >= 100 && price <= 250;

            case "250-500":
                return price > 250 && price <= 500;

            case "over-500":
                return price > 500;

            default:
                return true;

        }

    }


    /* =================================
        PRODUCT SORTING
    ================================= */

    function sortProducts() {

        const sorted = [...products];

        switch (sortSelect.value) {

            case "price-asc":

                sorted.sort((a, b) =>
                    Number(a.dataset.price) -
                    Number(b.dataset.price)
                );

                break;

            case "price-desc":

                sorted.sort((a, b) =>
                    Number(b.dataset.price) -
                    Number(a.dataset.price)
                );

                break;

            case "name-asc":

                sorted.sort((a, b) =>
                    a.dataset.name.localeCompare(
                        b.dataset.name,
                        "en-ZA"
                    )
                );

                break;

            case "name-desc":

                sorted.sort((a, b) =>
                    b.dataset.name.localeCompare(
                        a.dataset.name,
                        "en-ZA"
                    )
                );

                break;

            default:

                // Preserve the original featured order.

                break;

        }

        sorted.forEach(product => {

            productGrid.appendChild(product);

        });

    }


    /* =================================
        APPLY PRODUCT FILTERS
    ================================= */

    function filterProducts() {

        let visibleCount = 0;

        products.forEach(product => {

            const category = product.dataset.category;

            const price = Number(
                product.dataset.price
            );

            const availability =
                product.dataset.availability;

            const colours =
                (product.dataset.colour || "")
                .split(/\s+/);

            const materials =
                (product.dataset.material || "")
                .split(/\s+/);


            /* Category */

            const categoryMatch =
                activeCategory === "all" ||
                category === activeCategory;


            /* Availability */

            const availabilityMatch =
                availabilityFilter.value === "all" ||
                availability === availabilityFilter.value;


            /* Price */

            const priceMatch =
                matchesPrice(price, priceFilter.value);


            /* Colour */

            const colourMatch =
                colourFilter.value === "all" ||
                colours.includes(colourFilter.value);


            /* Material */

            const materialMatch =
                materialFilter.value === "all" ||
                materials.includes(materialFilter.value);


            /* Combined filtering */

            const isVisible =
                categoryMatch &&
                availabilityMatch &&
                priceMatch &&
                colourMatch &&
                materialMatch;


            product.hidden = !isVisible;

            if (isVisible) {

                visibleCount++;

            }

        });


        /* Update the results count */

        productCount.textContent =
            `${visibleCount} ${
                visibleCount === 1
                    ? "product"
                    : "products"
            }`;


        /* Empty state */

        productGrid.hidden = visibleCount === 0;

        emptyMessage.hidden = visibleCount !== 0;


        /* Apply selected sorting */

        sortProducts();

    }


    /* =================================
        CATEGORY BUTTON EVENTS
    ================================= */

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            activeCategory = button.dataset.category;

            updateCategoryButtons();

            filterProducts();

        });

    });


    /* =================================
        FILTER CHANGE EVENTS
    ================================= */

    const filterControls = [

        availabilityFilter,
        priceFilter,
        colourFilter,
        materialFilter

    ];

    filterControls.forEach(control => {

        control.addEventListener(
            "change",
            filterProducts
        );

    });


    /* =================================
        SORTING EVENT
    ================================= */

    sortSelect.addEventListener(
        "change",
        sortProducts
    );


    /* =================================
        RESET ALL FILTERS
    ================================= */

    function resetFilters() {

        activeCategory = "all";

        availabilityFilter.value = "all";

        priceFilter.value = "all";

        colourFilter.value = "all";

        materialFilter.value = "all";

        sortSelect.value = "featured";

        updateCategoryButtons();

        filterProducts();

        categoryButtons[0]?.focus();

    }

    resetButton?.addEventListener(
        "click",
        resetFilters
    );


    /* =================================
        CATEGORY FROM URL PARAMETERS
    ================================= */

    const params = new URLSearchParams(
        window.location.search
    );

    const requestedCategory =
        params.get("category");

    const validCategories = categoryButtons.map(
        button => button.dataset.category
    );

    if (
        requestedCategory &&
        validCategories.includes(requestedCategory)
    ) {

        activeCategory = requestedCategory;

    }


    /* =================================
        INITIALISE COLLECTION
    ================================= */

    updateCategoryButtons();

    filterProducts();

});