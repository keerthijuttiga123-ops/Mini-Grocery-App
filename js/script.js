const productDatabase = [
    { 
        name: "Mezan Cooking Oil - 1L", 
        category: "Vegetables", 
        price: "$10.75", 
        tag: "15% Save", 
        img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200" 
    },
    { 
        name: "Knorr Chicken Cubes", 
        category: "Vegetables", 
        price: "$1.25", 
        tag: "5% Save", 
        img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200" 
    },
    { 
        name: "Fresh Red Apples", 
        category: "Fruits", 
        price: "$2.99", 
        tag: "10% Save", 
        img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200" 
    },
    { 
        name: "Organic Bananas", 
        category: "Fruits", 
        price: "$1.49", 
        tag: "12% Save", 
        img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=200" 
    },
    { 
        name: "Pure Orange Juice", 
        category: "Drink", 
        price: "$3.50", 
        tag: "10% Save", 
        img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=200" 
    },
    { 
        name: "Mineral Water - 1.5L", 
        category: "Drink", 
        price: "$0.99", 
        tag: "Buy 1 Get 1", 
        img: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=200" 
    },
    { 
        name: "Chocolate Cupcake", 
        category: "Sweets", 
        price: "$2.25", 
        tag: "Fresh Baked", 
        img: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=200" 
    }
];

let globalCartItems = 0;
let currentActiveCategory = "Vegetables"; 
let searchSearchPhrase = "";

// 1. BUILDS & DISPLAYS THE ITEMS GRID
function buildProductGrid() {
    const grid = document.getElementById("grid-container");
    if(!grid) return;
    grid.innerHTML = ""; 

    // Filter items based on selected category AND typed search terms
    const filtered = productDatabase.filter(p => {
        const matchesCategory = p.category === currentActiveCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchSearchPhrase.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if(filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column: span 2; text-align: center; color: #999; padding: 20px;">No items found.</p>`;
        return;
    }

    filtered.forEach(p => {
        grid.innerHTML += `
            <div class="item-card">
                <span class="card-tag">${p.tag}</span>
                <div class="card-img-container">
                    <img src="${p.img}" alt="${p.name}">
                </div>
                <h4 class="card-name">${p.name}</h4>
                <div class="card-bottom">
                    <span class="card-price">${p.price}</span>
                    <button class="card-add-btn" onclick="incrementCart()"><i class="fa-solid fa-plus"></i></button>
                </div>
            </div>
        `;
    });
}

// 2. CATEGORY PILL NAVIGATION CLICK LOGIC
function filterCategory(chosenCategoryName) {
    currentActiveCategory = chosenCategoryName;

    document.querySelectorAll('.cat-pill').forEach(pill => {
        pill.classList.remove('selected');
    });

    const targetButtonNode = document.getElementById(`cat-${chosenCategoryName}`);
    if (targetButtonNode) {
        targetButtonNode.classList.add('selected');
    }

    buildProductGrid();
}

// 3. GREEN "+" BUTTON: INCREMENTS BASKET COUNTER
function incrementCart() {
    globalCartItems++;
    const label = document.getElementById('cart-counter');
    if(label) label.innerText = `Cart(${globalCartItems})`;
}

// 4. ATTACHES INTERACTIVE FEATURES ONCE PAGE LOADS
window.addEventListener('DOMContentLoaded', () => {
    buildProductGrid();

    // Setup Live Search Bar functionality
    const searchBarInput = document.querySelector('.search-wrapper input');
    if(searchBarInput) {
        searchBarInput.addEventListener('input', (e) => {
            searchSearchPhrase = e.target.value;
            buildProductGrid();
        });
    }

    // Setup Home Navigation Click Action (Resets filters to default view)
    const homeButton = document.querySelector('.dock-item.active');
    if(homeButton) {
        homeButton.addEventListener('click', () => {
            if(searchBarInput) searchBarInput.value = "";
            searchSearchPhrase = "";
            filterCategory('Vegetables');
        });
    }

    // Setup Cart Dock Tab Click Action (Triggers popup checkout breakdown status)
    const cartDockTab = document.getElementById('cart-counter').parentElement;
    if(cartDockTab) {
        cartDockTab.addEventListener('click', () => {
            alert(`🛒 Checkout Basket Status:\nYou currently have (${globalCartItems}) items added to your order!`);
        });
    }
});