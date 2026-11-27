const API_URL = '/api'; // Используем Nginx для проксирования запросов

// Функция для обновления списка товаров
async function fetchProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);
        const products = await response.json();
        const listDiv = document.getElementById('list');
        listDiv.innerHTML = '';
        
        if (products.length === 0) {
            listDiv.innerHTML = '<p>Товаров пока нет</p>';
            return;
        }

        products.forEach(p => {
            const div = document.createElement('div');
            div.className = 'product-item';
            div.innerHTML = `<strong>${p.name}</strong> (Артикул: ${p.sku})<br>Мин. остаток: ${p.min_stock}`;
            listDiv.appendChild(div);
        });
    } catch (error) {
        alert('Ошибка при загрузке товаров: ' + error);
    }
}

// Добавление товара
document.getElementById('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        name: document.getElementById('name').value,
        sku: document.getElementById('sku').value,
        min_stock: parseInt(document.getElementById('min_stock').value)
    };

    try {
        const response = await fetch(`${API_URL}/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        if (!response.ok) {
            alert('Ошибка при добавлении товара (возможно, такой артикул уже есть)');
        } else {
            alert('Товар успешно добавлен!');
            fetchProducts();
        }
    } catch (error) {
        alert('Ошибка соединения: ' + error);
    }
});

// Приход на склад
document.getElementById('stockForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        sku: document.getElementById('stock_sku').value,
        quantity: parseInt(document.getElementById('quantity').value)
    };

    try {
        const response = await fetch(`${API_URL}/stock/receive`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        alert(result.message || result.error || 'Операция выполнена');
    } catch (error) {
        alert('Ошибка соединения: ' + error);
    }
});

// Загружаем список при открытии страницы
fetchProducts();