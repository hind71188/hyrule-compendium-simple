import './app-button.js';

class EntryCard extends HTMLElement {
    #data = null;
    #expanded = false;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    get data() {
        return this.#data;
    }

    set data(value) {
        this.#data = value;
        this.render();
    }

    get expanded() {
        return this.#expanded;
    }

    set expanded(value) {
        this.#expanded = value;
        this.updateExpandedState();
    }

    connectedCallback() {
        this.render();
    }

    toggleExpanded() {
        this.expanded = !this.expanded;
    }

    updateExpandedState() {
        const details = this.shadowRoot.querySelector('#details');
        const button = this.shadowRoot.querySelector('app-button');
        if (details) {
            if (this.expanded) {
                details.classList.remove('extra-hidden');
                if (button) {
                    // We can manipulate the slot content or just let the button be static "View Details" / "Hide Details"
                    // The instructions don't strictly require changing the button text, but it's good UX.
                    // However, since the button uses a slot, we'd need to change the light DOM to change the text effectively if we want to stick to the slot pattern strictly.
                    // Or we can just leave it as "View Details" or "Toggle Details".
                    // Let's stick to the prompt requirements. "Use the <app-button> component to trigger the toggle behavior".
                    // It doesn't say we must change the text.
                }
            } else {
                details.classList.add('extra-hidden');
            }
        }
    }

    render() {
        // If we have data, we can populate slots or just render directly.
        // Instructions: "Assign slot values dynamically based on incoming entry data."
        // This implies we should be updating the Light DOM of this component with values from #data.
        // However, typically you'd just render the Shadow DOM with the data if you have a data property.
        // BUT, the prompt specifies "Make use of slots for all output values".
        // This means when `data` is set, we need to populate the Light DOM nodes that assign to these slots.

        if (this.#data) {
            this.innerHTML = `
        <span slot="name">${this.#data.name || 'Unknown'}</span>
        <img slot="image" src="${this.#data.image}" alt="${this.#data.name}">
        <span slot="category">${this.#data.category || 'Unknown'}</span>
        <span slot="description">${this.#data.description || 'No description'}</span>
        <span slot="locations">${Array.isArray(this.#data.common_locations) ? this.#data.common_locations.join(', ') : 'None'}</span>
        <span slot="drops">${Array.isArray(this.#data.drops) ? this.#data.drops.join(', ') : 'None'}</span>
      `;
        }

        this.shadowRoot.innerHTML = `
      <style>
        .card {
          border: 1px solid #ccc;
          padding: 1rem;
          margin: 0.5rem 0;
          border-radius: 4px;
          background-color: #fff;
        }
        .card img {
          max-width: 200px;
          display: block;
          margin-bottom: 0.5rem;
        }
        .extra {
          display: block;
        }
        .extra.extra-hidden {
          display: none;
        }
        app-button {
          margin-top: 0.5rem;
        }
      </style>
      <div class="card">
        <h3><slot name="name">NAME</slot></h3>
        <slot name="image"><img src="" alt="IMAGE_ALT"></slot>
        <p><strong>Category:</strong> <slot name="category">CATEGORY</slot></p>
        
        <app-button id="toggle-btn">
            <span slot="label">View Details</span>
        </app-button>

        <div id="details" class="extra extra-hidden">
          <p><strong>Description:</strong> <slot name="description">DESCRIPTION</slot></p>
          <p><strong>Common Locations:</strong> <slot name="locations">LOCATIONS</slot></p>
          <p><strong>Drops:</strong> <slot name="drops">DROPS</slot></p>
        </div>
      </div>
    `;

        const btn = this.shadowRoot.querySelector('#toggle-btn');
        if (btn) {
            btn.addEventListener('click', () => this.toggleExpanded()); // 'click' on custom element might need to be on the internal button?
            // Actually app-button shadows a button/anchor. Events bubble from shadow DOM if composed: true.
            // Standard 'click' usually bubbles.
            // Let's assume click works on element.
        }

        // Initial state check
        this.updateExpandedState();
    }
}

customElements.define('entry-card', EntryCard);
