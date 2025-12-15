import './components/app-header.js';
import './components/app-button.js';

const categories = ['creatures', 'monsters', 'materials', 'equipment', 'treasure'];

// Programmatically add buttons
const container = document.querySelector('#category-buttons');

if (container) {
    categories.forEach(category => {
        const button = document.createElement('app-button');
        // Ensure the label is capitalized for display
        const label = category.charAt(0).toUpperCase() + category.slice(1);

        // Set attributes
        button.setAttribute('href', `category.html?category=${category}`);

        // Set slot content
        button.innerHTML = `<span slot="label">${label}</span>`;

        // Append to container
        container.appendChild(button);
    });
}
