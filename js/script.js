// ===================================
// Recipe Book - JavaScript Application
// ===================================

// ---- Application State ----
const app = {
    recipes: [],
    currentFilter: 'All',
    searchQuery: '',
    
    // LocalStorage key
    storageKey: 'recipeBookData',
    
    // Initialize the application
    init() {
        this.loadRecipes();
        this.setupEventListeners();
        this.loadSampleRecipes();
        this.renderRecipes();
    },
    
    // Load recipes from localStorage
    loadRecipes() {
        const stored = localStorage.getItem(this.storageKey);
        this.recipes = stored ? JSON.parse(stored) : [];
    },
    
    // Save recipes to localStorage
    saveRecipes() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.recipes));
    },
    
    // Load sample recipes for demonstration
    loadSampleRecipes() {
        // Only load if there are no recipes yet
        if (this.recipes.length === 0) {
            const sampleRecipes = [
                {
                    id: Date.now() + 1,
                    name: 'Classic Chocolate Chip Cookies',
                    category: 'Dessert',
                    ingredients: [
                        '2 1/4 cups all-purpose flour',
                        '1 tsp baking soda',
                        '1 tsp salt',
                        '1 cup butter, softened',
                        '3/4 cup granulated sugar',
                        '3/4 cup packed brown sugar',
                        '2 large eggs',
                        '2 tsp vanilla extract',
                        '2 cups chocolate chips'
                    ],
                    steps: [
                        'Preheat oven to 375°F',
                        'Combine flour, baking soda, and salt in a small bowl',
                        'In a large bowl, beat butter and both sugars until creamy',
                        'Add eggs and vanilla to butter mixture and beat well',
                        'Gradually add flour mixture to butter mixture and mix',
                        'Stir in chocolate chips',
                        'Drop rounded tablespoons of dough onto ungreased baking sheets',
                        'Bake for 9-11 minutes or until golden brown',
                        'Cool on baking sheets for 2 minutes, then transfer to wire racks'
                    ],
                    prepTime: 15,
                    cookTime: 10,
                    servings: 48,
                    image: null,
                    notes: 'For chewier cookies, slightly underbake them. You can also add 1 cup of nuts if desired.'
                },
                {
                    id: Date.now() + 2,
                    name: 'Spaghetti Carbonara',
                    category: 'Main Course',
                    ingredients: [
                        '1 lb spaghetti',
                        '6 slices bacon, chopped',
                        '4 large eggs',
                        '1 cup grated Parmesan cheese',
                        '2 cloves garlic, minced',
                        'Salt and black pepper to taste',
                        'Fresh parsley for garnish'
                    ],
                    steps: [
                        'Cook spaghetti according to package directions',
                        'While pasta cooks, fry bacon until crispy and set aside',
                        'In a bowl, whisk together eggs, Parmesan cheese, salt, and pepper',
                        'Reserve 1 cup of pasta cooking water before draining',
                        'Add garlic to bacon fat and sauté for 30 seconds',
                        'Toss hot pasta with bacon and garlic',
                        'Remove from heat and quickly stir in egg mixture',
                        'Add reserved pasta water gradually until desired consistency',
                        'Serve immediately with fresh parsley and extra Parmesan'
                    ],
                    prepTime: 10,
                    cookTime: 20,
                    servings: 4,
                    image: null,
                    notes: 'Keep the heat low when adding eggs to prevent scrambling. The heat from the pasta cooks the eggs.'
                },
                {
                    id: Date.now() + 3,
                    name: 'Vegetable Stir-Fry',
                    category: 'Main Course',
                    ingredients: [
                        '2 tbsp vegetable oil',
                        '2 cloves garlic, minced',
                        '2 cups broccoli florets',
                        '1 red bell pepper, sliced',
                        '1 cup snap peas',
                        '1 carrot, julienned',
                        '3 tbsp soy sauce',
                        '1 tbsp sesame oil',
                        '1 tsp cornstarch',
                        '1/2 cup vegetable broth',
                        'Sesame seeds for garnish'
                    ],
                    steps: [
                        'Heat vegetable oil in a large wok or skillet over high heat',
                        'Add garlic and stir-fry for 30 seconds until fragrant',
                        'Add harder vegetables first (broccoli, carrot)',
                        'Stir-fry for 3-4 minutes until slightly tender',
                        'Add remaining vegetables and continue stir-frying',
                        'Mix soy sauce, sesame oil, cornstarch, and broth in a bowl',
                        'Pour sauce over vegetables and toss quickly',
                        'Cook for 2-3 minutes until sauce thickens',
                        'Serve immediately over rice and garnish with sesame seeds'
                    ],
                    prepTime: 15,
                    cookTime: 10,
                    servings: 4,
                    image: null,
                    notes: 'Have all ingredients prepped before cooking as stir-frying happens quickly. Adjust vegetables based on preference.'
                }
            ];
            
            this.recipes = sampleRecipes;
            this.saveRecipes();
        }
    },
    
    // Setup all event listeners
    setupEventListeners() {
        // Navigation buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleNavigation(e));
        });
        
        // Recipe form submission
        document.getElementById('recipeForm').addEventListener('submit', (e) => this.handleFormSubmit(e));
        
        // Image preview
        document.getElementById('recipeImage').addEventListener('change', (e) => this.handleImagePreview(e));
        
        // Search functionality
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchQuery = e.target.value.toLowerCase();
            this.renderRecipes();
        });
        
        // Clear search button
        document.getElementById('clearSearch').addEventListener('click', () => {
            document.getElementById('searchInput').value = '';
            this.searchQuery = '';
            this.renderRecipes();
        });
        
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilter(e));
        });
        
        // Modal close button
        document.querySelector('.modal-close').addEventListener('click', () => this.closeModal());
        
        // Modal background click
        document.getElementById('recipeModal').addEventListener('click', (e) => {
            if (e.target.id === 'recipeModal') {
                this.closeModal();
            }
        });
    },
    
    // Handle navigation between sections
    handleNavigation(e) {
        const sectionName = e.currentTarget.dataset.section;
        
        // Update active nav button
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        e.currentTarget.classList.add('active');
        
        // Update active section
        document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
        document.getElementById(sectionName).classList.add('active');
        
        // Reset form if navigating to add recipe
        if (sectionName === 'add-recipe') {
            document.getElementById('recipeForm').reset();
            document.getElementById('imagePreview').innerHTML = '';
            document.getElementById('imagePreview').style.display = 'none';
            this.clearAllErrors();
        }
    },
    
    // Handle form submission for adding recipes
    handleFormSubmit(e) {
        e.preventDefault();
        
        // Clear previous error messages
        this.clearAllErrors();
        
        // Validate form
        if (!this.validateForm()) {
            return;
        }
        
        // Get form data
        const formData = new FormData(document.getElementById('recipeForm'));
        
        // Get image as base64
        let imageData = null;
        if (formData.get('recipeImage').size > 0) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imageData = e.target.result;
                this.saveRecipe(formData, imageData);
            };
            reader.readAsDataURL(formData.get('recipeImage'));
        } else {
            this.saveRecipe(formData, null);
        }
    },
    
    // Save recipe to the application
    saveRecipe(formData, imageData) {
        const recipe = {
            id: Date.now(),
            name: formData.get('recipeName').trim(),
            category: formData.get('category'),
            ingredients: formData.get('ingredients').split('\n').map(i => i.trim()).filter(i => i),
            steps: formData.get('steps').split('\n').map(s => s.trim()).filter(s => s),
            prepTime: parseInt(formData.get('prepTime')),
            cookTime: parseInt(formData.get('cookTime')),
            servings: parseInt(formData.get('servings')),
            image: imageData,
            notes: formData.get('notes').trim()
        };
        
        // Add to recipes array
        this.recipes.unshift(recipe);
        
        // Save to localStorage
        this.saveRecipes();
        
        // Show success message
        const successMsg = document.getElementById('successMessage');
        successMsg.style.display = 'block';
        setTimeout(() => {
            successMsg.style.display = 'none';
        }, 3000);
        
        // Reset form
        document.getElementById('recipeForm').reset();
        document.getElementById('imagePreview').innerHTML = '';
        document.getElementById('imagePreview').style.display = 'none';
        
        // Navigate to my recipes and render
        this.currentFilter = 'All';
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.filter-btn')[0].classList.add('active');
        document.getElementById('my-recipes').classList.add('active');
        document.getElementById('add-recipe').classList.remove('active');
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector('[data-section="my-recipes"]').classList.add('active');
        this.renderRecipes();
    },
    
    // Validate form inputs
    validateForm() {
        let isValid = true;
        
        // Recipe name validation
        const name = document.getElementById('recipeName').value.trim();
        if (!name) {
            this.showError('nameError', 'Recipe name is required');
            isValid = false;
        } else if (name.length < 3) {
            this.showError('nameError', 'Recipe name must be at least 3 characters');
            isValid = false;
        }
        
        // Category validation
        const category = document.getElementById('category').value;
        if (!category) {
            this.showError('categoryError', 'Please select a category');
            isValid = false;
        }
        
        // Ingredients validation
        const ingredients = document.getElementById('ingredients').value.trim();
        if (!ingredients) {
            this.showError('ingredientsError', 'At least one ingredient is required');
            isValid = false;
        }
        
        // Steps validation
        const steps = document.getElementById('steps').value.trim();
        if (!steps) {
            this.showError('stepsError', 'At least one preparation step is required');
            isValid = false;
        }
        
        // Prep time validation
        const prepTime = document.getElementById('prepTime').value;
        if (!prepTime || prepTime < 0) {
            this.showError('prepTimeError', 'Prep time must be a valid number');
            isValid = false;
        }
        
        // Cook time validation
        const cookTime = document.getElementById('cookTime').value;
        if (!cookTime || cookTime < 0) {
            this.showError('cookTimeError', 'Cook time must be a valid number');
            isValid = false;
        }
        
        // Servings validation
        const servings = document.getElementById('servings').value;
        if (!servings || servings < 1) {
            this.showError('servingsError', 'Servings must be at least 1');
            isValid = false;
        }
        
        return isValid;
    },
    
    // Show error message
    showError(elementId, message) {
        document.getElementById(elementId).textContent = message;
    },
    
    // Clear all error messages
    clearAllErrors() {
        document.querySelectorAll('.error-msg').forEach(msg => msg.textContent = '');
    },
    
    // Handle image preview
    handleImagePreview(e) {
        const file = e.target.files[0];
        const preview = document.getElementById('imagePreview');
        
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                preview.innerHTML = `<img src="${e.target.result}" alt="Recipe preview">`;
                preview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        } else {
            preview.innerHTML = '';
            preview.style.display = 'none';
        }
    },
    
    // Handle filter selection
    handleFilter(e) {
        this.currentFilter = e.target.dataset.filter;
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        this.renderRecipes();
    },
    
    // Render recipes in the grid
    renderRecipes() {
        const grid = document.getElementById('recipesGrid');
        
        // Filter recipes based on search query and category
        let filteredRecipes = this.recipes.filter(recipe => {
            const matchesSearch = recipe.name.toLowerCase().includes(this.searchQuery) ||
                                recipe.ingredients.some(ing => ing.toLowerCase().includes(this.searchQuery)) ||
                                recipe.category.toLowerCase().includes(this.searchQuery);
            
            const matchesCategory = this.currentFilter === 'All' || recipe.category === this.currentFilter;
            
            return matchesSearch && matchesCategory;
        });
        
        // Clear grid
        grid.innerHTML = '';
        
        // Show empty state if no recipes
        if (filteredRecipes.length === 0) {
            grid.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📭</div>
                    <h3>No recipes found</h3>
                    <p>${this.recipes.length === 0 ? 'Start by adding your first recipe using the "Add Recipe" section.' : 'Try adjusting your search or filters.'}</p>
                </div>
            `;
            return;
        }
        
        // Render recipe cards
        filteredRecipes.forEach(recipe => {
            const card = this.createRecipeCard(recipe);
            grid.appendChild(card);
        });
    },
    
    // Create recipe card element
    createRecipeCard(recipe) {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        
        const totalTime = recipe.prepTime + recipe.cookTime;
        const imageHtml = recipe.image 
            ? `<img src="${recipe.image}" alt="${recipe.name}" class="recipe-image has-image">`
            : `<div class="recipe-image">🍳</div>`;
        
        card.innerHTML = `
            ${imageHtml}
            <div class="recipe-card-content">
                <h3>${this.escapeHtml(recipe.name)}</h3>
                <span class="recipe-category">${recipe.category}</span>
                <div class="recipe-info">
                    <div class="recipe-info-item">
                        <span>⏱️</span>
                        <span>${totalTime} min</span>
                    </div>
                    <div class="recipe-info-item">
                        <span>🍽️</span>
                        <span>${recipe.servings} servings</span>
                    </div>
                </div>
                <div class="recipe-actions">
                    <button class="btn-view" data-id="${recipe.id}">View</button>
                    <button class="btn-delete" data-id="${recipe.id}">Delete</button>
                </div>
            </div>
        `;
        
        // Add event listeners
        card.querySelector('.btn-view').addEventListener('click', () => this.viewRecipe(recipe.id));
        card.querySelector('.btn-delete').addEventListener('click', () => this.deleteRecipe(recipe.id));
        
        return card;
    },
    
    // View recipe details in modal
    viewRecipe(id) {
        const recipe = this.recipes.find(r => r.id === id);
        if (!recipe) return;
        
        const imageHtml = recipe.image 
            ? `<img src="${recipe.image}" alt="${recipe.name}" class="modal-recipe-image has-image">`
            : `<div class="modal-recipe-image">🍳</div>`;
        
        const ingredientsList = recipe.ingredients
            .map(ing => `<li>${this.escapeHtml(ing)}</li>`)
            .join('');
        
        const stepsList = recipe.steps
            .map(step => `<li>${this.escapeHtml(step)}</li>`)
            .join('');
        
        const notesHtml = recipe.notes 
            ? `<div class="recipe-section"><div class="recipe-notes"><strong>📝 Notes:</strong> ${this.escapeHtml(recipe.notes)}</div></div>`
            : '';
        
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            ${imageHtml}
            <h2>${this.escapeHtml(recipe.name)}</h2>
            <span class="recipe-category">${recipe.category}</span>
            
            <div class="recipe-details">
                <div class="detail-item">
                    <div class="detail-item-value">${recipe.prepTime}</div>
                    <div class="detail-item-label">Prep Time (min)</div>
                </div>
                <div class="detail-item">
                    <div class="detail-item-value">${recipe.cookTime}</div>
                    <div class="detail-item-label">Cook Time (min)</div>
                </div>
                <div class="detail-item">
                    <div class="detail-item-value">${recipe.servings}</div>
                    <div class="detail-item-label">Servings</div>
                </div>
            </div>
            
            <div class="recipe-section">
                <h3>📝 Ingredients</h3>
                <ul class="ingredients-list">
                    ${ingredientsList}
                </ul>
            </div>
            
            <div class="recipe-section">
                <h3>👨‍🍳 Preparation Steps</h3>
                <ol class="steps-list">
                    ${stepsList}
                </ol>
            </div>
            
            ${notesHtml}
            
            <div class="modal-actions">
                <button class="btn btn-delete" data-id="${recipe.id}">Delete Recipe</button>
                <button class="btn btn-secondary" onclick="app.closeModal()">Close</button>
            </div>
        `;
        
        // Add delete event listener
        modalBody.querySelector('.btn-delete').addEventListener('click', () => {
            this.deleteRecipe(id);
            this.closeModal();
        });
        
        // Show modal
        document.getElementById('recipeModal').classList.add('active');
    },
    
    // Delete recipe
    deleteRecipe(id) {
        if (confirm('Are you sure you want to delete this recipe?')) {
            this.recipes = this.recipes.filter(r => r.id !== id);
            this.saveRecipes();
            this.renderRecipes();
        }
    },
    
    // Close modal
    closeModal() {
        document.getElementById('recipeModal').classList.remove('active');
    },
    
    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

// ---- Initialize Application ----
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
