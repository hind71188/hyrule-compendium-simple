import './components/app-header.js';
import './components/app-button.js';
import './components/entry-card.js';

// Get category from URL
const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get('category');

const titleElement = document.getElementById('category-title');
const entriesList = document.getElementById('entries-list');

if (category) {
    if (titleElement) {
        titleElement.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    }
    fetchEntries(category);
} else {
    if (entriesList) {
        entriesList.innerHTML = '<p>No category selected.</p>';
    }
}

async function fetchEntries(category) {
    try {
        const response = await fetch(`https://botw-compendium.herokuapp.com/api/v3/compendium/category/${category}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const json = await response.json();
        renderEntries(json.data);
    } catch (error) {
        console.error('Error fetching data:', error);
        if (entriesList) {
            entriesList.innerHTML = `<p>Error loading data: ${error.message}</p>`;
        }
    }
}

function renderEntries(entries) {
    if (!entriesList) return;
    entriesList.innerHTML = ''; // Clear loading/existing

    // Sort entries by id or name if desired, API usually returns meaningful order but let's just render.
    // Ensure entries is an array
    const data = Array.isArray(entries) ? entries : [];

    if (data.length === 0) {
        entriesList.innerHTML = '<p>No entries found for this category.</p>';
        return;
    }

    data.forEach(entry => {
        const card = document.createElement('entry-card');
        card.data = entry; // This setter triggers render logic in component
        entriesList.appendChild(card);
    });
}
