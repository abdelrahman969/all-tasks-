// API Base URL
const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// DOM Elements
const categoriesTabs = document.querySelector('.categories-tabs');
const mealsGrid = document.querySelector('.meals-grid');
const modal = document.querySelector('.meal-details-modal');
const closeModal = document.querySelector('.close-modal');
const mealDetails = document.querySelector('.meal-details');

// Fetch Categories
async function fetchCategories() {
    try {
        const response = await fetch(`${API_BASE_URL}/categories.php`);
        const data = await response.json();
        displayCategories(data.categories);
    } catch (error) {
        console.error('Error fetching categories:', error);
    }
}

// Display Categories
function displayCategories(categories) {
    // Add 'All' at the beginning
    const allCategories = [{ strCategory: 'All' }, ...categories];
    categoriesTabs.innerHTML = allCategories.map((category, idx) => `
        <div class="category-tab${idx === 0 ? ' active' : ''}" data-category="${category.strCategory}">
            ${category.strCategory}
        </div>
    `).join('');

    // Add click event to categories
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            if (tab.dataset.category === 'All') {
                fetchAllMeals();
            } else {
                fetchMealsByCategory(tab.dataset.category);
            }
        });
    });
}

// Fetch Meals by Category
async function fetchMealsByCategory(category) {
    try {
        const response = await fetch(`${API_BASE_URL}/filter.php?c=${category}`);
        const data = await response.json();
        displayMeals(data.meals);
    } catch (error) {
        console.error('Error fetching meals:', error);
    }
}

// Display Meals
function displayMeals(meals) {
    mealsGrid.innerHTML = '';
    meals.forEach(meal => {
        fetch(`${API_BASE_URL}/lookup.php?i=${meal.idMeal}`)
            .then(response => response.json())
            .then(data => {
                const mealDetails = data.meals[0];
                const area = mealDetails.strArea || 'Unknown';
                const countryCode = getCountryCode(area);
                // علم الأمم المتحدة كافتراضي
                const flagUrl = `https://flagsapi.com/${countryCode}/flat/24.png`;
                const areaIcon = `<span class="meal-area"><img src='${flagUrl}' alt='${area} flag' onerror="this.onerror=null;this.src='https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Flag_of_the_United_Nations.svg/24px-Flag_of_the_United_Nations.svg.png'"> ${area}</span>`;
                const mealCard = document.createElement('div');
                mealCard.className = 'meal-card';
                mealCard.setAttribute('data-id', meal.idMeal);
                mealCard.innerHTML = `
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                    <div class="meal-info">
                        <h3>${meal.strMeal}</h3>
                        ${areaIcon}
                    </div>
                    <button class="view-recipe-btn">View Recipe</button>
                `;
                mealCard.querySelector('.view-recipe-btn').addEventListener('click', (e) => {
                    e.stopPropagation();
                    fetchMealDetails(meal.idMeal);
                });
                mealCard.addEventListener('click', () => {
                    fetchMealDetails(meal.idMeal);
                });
                mealsGrid.appendChild(mealCard);
            });
    });
}

// Helper: تحويل اسم البلد إلى كود علم
function getCountryCode(area) {
    // قائمة مختصرة لبعض الدول المشهورة في API
    const map = {
        'American': 'US',
        'British': 'GB',
        'Canadian': 'CA',
        'Chinese': 'CN',
        'Croatian': 'HR',
        'Dutch': 'NL',
        'Egyptian': 'EG',
        'French': 'FR',
        'Greek': 'GR',
        'Indian': 'IN',
        'Irish': 'IE',
        'Italian': 'IT',
        'Jamaican': 'JM',
        'Japanese': 'JP',
        'Kenyan': 'KE',
        'Malaysian': 'MY',
        'Mexican': 'MX',
        'Moroccan': 'MA',
        'Polish': 'PL',
        'Portuguese': 'PT',
        'Russian': 'RU',
        'Spanish': 'ES',
        'Thai': 'TH',
        'Tunisian': 'TN',
        'Turkish': 'TR',
        'Vietnamese': 'VN',
        'Unknown': 'UN'
    };
    return map[area] || 'UN';
}

// Fetch Meal Details
async function fetchMealDetails(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/lookup.php?i=${id}`);
        const data = await response.json();
        if (data.meals && data.meals[0]) {
            displayMealDetails(data.meals[0]);
        }
    } catch (error) {
        console.error('Error fetching meal details:', error);
    }
}

// Display Meal Details
function displayMealDetails(meal) {
    // Get ingredients
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            ingredients.push(`${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`);
        }
    }

    // أزرار المصادر
    let links = '';
    if (meal.strYoutube) {
        links += `<a href="${meal.strYoutube}" class="modal-btn youtube" target="_blank"><i class='fab fa-youtube'></i> youtube</a>`;
    }
    if (meal.strSource) {
        links += `<a href="${meal.strSource}" class="modal-btn source" target="_blank"><i class='fa fa-link'></i> source</a>`;
    }

    mealDetails.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <h2>${meal.strMeal}</h2>
        <div class="ingredients">
            <h3>Ingredients</h3>
            <ul>
                ${ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
            </ul>
        </div>
        <div class="instructions">
            <h3>Instructions</h3>
            <p>${meal.strInstructions}</p>
        </div>
        <div class="modal-links">
            ${links}
        </div>
    `;

    modal.classList.add('active');
}

// Close Modal
closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

// Close Modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// Fetch all meals (for 'All' tab)
function fetchAllMeals() {
    fetch(`${API_BASE_URL}/search.php?s=`)
        .then(response => response.json())
        .then(data => {
            if (data.meals) {
                displayMeals(data.meals);
            }
        })
        .catch(error => console.error('Error fetching all meals:', error));
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchCategories();
    // Load initial meals (All tab active by default)
    fetchAllMeals();
}); 