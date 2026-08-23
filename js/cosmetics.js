let cosmetics = [];

export function initializeCosmetics() {

    console.log("Cosmetics module loaded!");

    const cosmeticsLink = document.getElementById("cosmeticsLink");
    const cosmeticsSection = document.getElementById("cosmeticsSection");

    console.log("Link:", cosmeticsLink);
    console.log("Section:", cosmeticsSection);

    cosmeticsLink.addEventListener("click", function (event) {

        event.preventDefault();

        console.log("Cosmetics clicked!");

        cosmeticsSection.hidden = !cosmeticsSection.hidden;
    });

    const searchInput = document.getElementById("cosmeticsSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const costMinInput = document.getElementById("costMin");
    const costMaxInput = document.getElementById("costMax");

    // Any change to search/category/cost re-applies all filters together
    if (searchInput) {
        searchInput.addEventListener("input", applyFilters);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", applyFilters);
    }

    if (costMinInput) {
        costMinInput.addEventListener("input", applyFilters);
    }

    if (costMaxInput) {
        costMaxInput.addEventListener("input", applyFilters);
    }

    fetch("js/dataset.json")
        .then(response => {
            console.log("JSON response:", response);

            if (!response.ok) {
                throw new Error("Could not load JSON");
            }

            return response.json();
        })
        .then(data => {

            console.log("JSON data:", data);

            cosmetics = data;

            populateCategoryFilter(cosmetics);
            displayCosmetics(cosmetics);
        })
        .catch(error => {
            console.error("ERROR:", error);
        });
}


function populateCategoryFilter(list) {

    const categoryFilter = document.getElementById("categoryFilter");

    if (!categoryFilter) {
        return;
    }

    // Grab every distinct "categoria" value that actually exists in the dataset
    const categories = [...new Set(list.map(item => item.categoria))].sort();

    categories.forEach(categoria => {
        const option = document.createElement("option");
        option.value = categoria;
        option.textContent = categoria;
        categoryFilter.appendChild(option);
    });
}


function applyFilters() {

    const searchInput = document.getElementById("cosmeticsSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const costMinInput = document.getElementById("costMin");
    const costMaxInput = document.getElementById("costMax");

    const searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const selectedCategory = categoryFilter ? categoryFilter.value : "";
    const minCost = costMinInput && costMinInput.value !== "" ? Number(costMinInput.value) : null;
    const maxCost = costMaxInput && costMaxInput.value !== "" ? Number(costMaxInput.value) : null;

    const filtered = cosmetics.filter(cosmetic => {

        const matchesSearch =
            searchText === "" ||
            cosmetic.nombre.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "" ||
            cosmetic.categoria === selectedCategory;

        const matchesMin =
            minCost === null || cosmetic.costo >= minCost;

        const matchesMax =
            maxCost === null || cosmetic.costo <= maxCost;

        return matchesSearch && matchesCategory && matchesMin && matchesMax;
    });

    displayCosmetics(filtered);
}


function displayCosmetics(list) {

    console.log("Displaying cosmetics:", list);

    const table = document.getElementById("cosmeticsTable");
    const noResults = document.getElementById("cosmeticsNoResults");

    if (!table) {
        console.error("cosmeticsTable was not found!");
        return;
    }

    table.innerHTML = "";

    list.forEach(cosmetic => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${cosmetic.nombre}</td>
            <td>${cosmetic.categoria}</td>
            <td>${cosmetic.costo}</td>
        `;

        table.appendChild(row);
    });

    if (noResults) {
        noResults.hidden = list.length !== 0;
    }
}