document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    loadTasks();

    addTaskBtn.addEventListener('click', () => {
        const taskText = taskInput.value.trim();
        if (taskText !== '') {
            addTask(taskText);
            taskInput.value = '';
            saveTasks();
        }
    });

    taskList.addEventListener('click', (event) => {
        if (event.target.classList.contains('delete-btn')) {
            event.target.parentElement.remove();
            saveTasks();
        }
    });

    function addTask(taskText) {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span>${taskText}</span>
            <button class="delete-btn">X</button>
        `;
        taskList.appendChild(listItem);
    }

    function saveTasks() {
        const tasks = [];
        taskList.querySelectorAll('li span').forEach(taskSpan => {
            tasks.push(taskSpan.textContent);
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks'));
        if (tasks) {
            tasks.forEach(taskText => {
                addTask(taskText);
            });
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: 'Smartphone X', category: 'Electronics', price: 799, rating: 4.5 },
        { id: 2, name: 'Denim Jacket', category: 'Clothing', price: 65, rating: 4.0 },
        { id: 3, name: 'Wireless Headphones', category: 'Electronics', price: 199, rating: 4.8 },
        { id: 4, name: 'Cotton T-Shirt', category: 'Clothing', price: 25, rating: 4.2 },
        { id: 5, name: 'Laptop Pro', category: 'Electronics', price: 1200, rating: 4.9 },
        { id: 6, name: 'Leather Boots', category: 'Clothing', price: 150, rating: 3.9 },
    ];

    const productGrid = document.getElementById('product-grid');
    const categoryFilters = document.querySelectorAll('.category-filter');
    const sortSelect = document.getElementById('sort-select');
    
    let currentFilteredProducts = [...products];

    function renderProducts(productsToRender) {
        productGrid.innerHTML = '';
        if (productsToRender.length === 0) {
            productGrid.innerHTML = '<p>No products found.</p>';
            return;
        }

        productsToRender.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.innerHTML = `
                <h3>${product.name}</h3>
                <p>Category: ${product.category}</p>
                <p class="price">$${product.price.toFixed(2)}</p>
                <p class="rating">Rating: ${product.rating} / 5</p>
            `;
            productGrid.appendChild(productCard);
        });
    }

    function applyFiltersAndSort() {
        let filtered = [...products];
        const activeCategories = Array.from(categoryFilters)
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.value);
        
        if (activeCategories.length > 0) {
            filtered = filtered.filter(product => activeCategories.includes(product.category));
        }

        const sortOption = sortSelect.value;
        if (sortOption === 'price-asc') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortOption === 'price-desc') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (sortOption === 'rating-desc') {
            filtered.sort((a, b) => b.rating - a.rating);
        }

        currentFilteredProducts = filtered;
        renderProducts(currentFilteredProducts);
    }

    renderProducts(products);

    categoryFilters.forEach(checkbox => {
        checkbox.addEventListener('change', applyFiltersAndSort);
    });

    sortSelect.addEventListener('change', applyFiltersAndSort);
});