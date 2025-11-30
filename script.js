// Recipe data
const recipes = [
    {
        title: "Pasta Carbonara",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80",
        description: "A classic Italian pasta dish with eggs, cheese, pancetta, and black pepper.",
        time: "30 mins",
        calories: "650 cal",
        rating: "4.8",
        category: "Pasta"
    },
    {
        title: "Fresh Garden Salad",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
        description: "Crisp vegetables with a light vinaigrette dressing.",
        time: "15 mins",
        calories: "220 cal",
        rating: "4.5",
        category: "Vegetarian"
    },
    {
        title: "Grilled Salmon",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
        description: "Perfectly grilled salmon with lemon and herbs.",
        time: "25 mins",
        calories: "450 cal",
        rating: "4.9",
        category: "Seafood"
    },
    {
        title: "Avocado Toast",
        image: "https://onedishkitchen.com/wp-content/uploads/2019/12/avocado-toast-one-dish-kitchen-2.jpg",
        description: "Classic avocado toast with optional egg, perfect for breakfast.",
        time: "10 mins",
        calories: "320 cal",
        rating: "4.8",
        category: "Breakfast"
    },
    {
        title: "Chocolate Cake",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
        description: "Rich and moist chocolate cake with ganache.",
        time: "45 mins",
        calories: "380 cal",
        rating: "4.9",
        category: "Dessert"
    },
    {
        title: "Tomato Basil Soup",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
        description: "Classic tomato soup with fresh basil.",
        time: "35 mins",
        calories: "180 cal",
        rating: "4.6",
        category: "Soups"
    },
    {
        title: "Margherita Pizza",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
        description: "Classic Italian pizza with fresh mozzarella and basil.",
        time: "30 mins",
        calories: "550 cal",
        rating: "4.8",
        category: "Dinner"
    },
    {
        title: "Fresh Sushi Roll",
        image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80",
        description: "Delicate sushi roll with fresh fish and vegetables.",
        time: "50 mins",
        calories: "320 cal",
        rating: "4.9",
        category: "Seafood"
    }
];

// Pagination settings
const recipesPerPage = 4;
let currentPage = 1;
let filteredRecipes = [...recipes]; // Store filtered recipes

// DOM Elements
const recipeGrid = document.getElementById('recipes');
const pageNumbers = document.getElementById('pageNumbers');
const prevButton = document.getElementById('prevPage');
const nextButton = document.getElementById('nextPage');
const searchInput = document.getElementById('search');
const filterButtons = document.querySelectorAll('.filter-btn');

// Create recipe card HTML
function createRecipeCard(recipe) {
    return `
        <div class="recipe-card">
            <img src="${recipe.image}" alt="${recipe.title}" class="recipe-img">
            <div class="recipe-info">
                <h3>${recipe.title}</h3>
                <p>${recipe.description}</p>
                <div class="recipe-meta">
                    <span><i class="fas fa-clock"></i> ${recipe.time}</span>
                    <span><i class="fas fa-fire"></i> ${recipe.calories}</span>
                    <span><i class="fas fa-star"></i> ${recipe.rating}</span>
                </div>
                <span class="category">${recipe.category}</span>
            </div>
        </div>
    `;
}

// Display recipes for current page
function displayRecipes() {
    const startIndex = (currentPage - 1) * recipesPerPage;
    const endIndex = startIndex + recipesPerPage;
    const recipesToShow = filteredRecipes.slice(startIndex, endIndex);
    
    recipeGrid.innerHTML = recipesToShow.map(recipe => createRecipeCard(recipe)).join('');
    updatePagination();
}

// Update pagination controls
function updatePagination() {
    const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);
    
    // Update page numbers
    pageNumbers.innerHTML = '';
    for (let i = 1; i <= totalPages; i++) {
        const pageNumber = document.createElement('div');
        pageNumber.className = `page-number ${i === currentPage ? 'active' : ''}`;
        pageNumber.textContent = i;
        pageNumber.addEventListener('click', () => {
            currentPage = i;
            displayRecipes();
        });
        pageNumbers.appendChild(pageNumber);
    }
    
    // Update button states
    prevButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages;
}

// Filter recipes by category
function filterRecipes(category) {
    if (category === 'all') {
        filteredRecipes = [...recipes];
    } else {
        filteredRecipes = recipes.filter(recipe => 
            recipe.category.toLowerCase() === category.toLowerCase()
        );
    }
    currentPage = 1; // Reset to first page when filtering
    displayRecipes();
}

// Search recipes
function searchRecipes(searchTerm) {
    searchTerm = searchTerm.toLowerCase();
    filteredRecipes = recipes.filter(recipe => 
        recipe.title.toLowerCase().includes(searchTerm) ||
        recipe.description.toLowerCase().includes(searchTerm) ||
        recipe.category.toLowerCase().includes(searchTerm)
    );
    currentPage = 1; // Reset to first page when searching
    displayRecipes();
}

// Event listeners for pagination
prevButton.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        displayRecipes();
    }
});

nextButton.addEventListener('click', () => {
    const totalPages = Math.ceil(filteredRecipes.length / recipesPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        displayRecipes();
    }
});

// Event listeners for filters
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active state
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filter recipes
        const category = button.dataset.category;
        filterRecipes(category);
    });
});

// Event listener for search
searchInput.addEventListener('input', (e) => {
    searchRecipes(e.target.value);
});

// Initialize
displayRecipes();