class AppButton extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    static get observedAttributes() {
        return ['href', 'label'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (oldValue !== newValue) {
            this.render();
        }
    }

    connectedCallback() {
        this.render();
    }

    render() {
        const href = this.getAttribute('href');
        // We can get the label either from an attribute or we can use a slot.
        // The instructions say "Make use of a slot with the name label".
        // But it also implies we might want to pass it as an attribute if we are setting it programmatically easily?
        // Actually, "Make use of a slot with the name label so the button text can be dynamically assigned" suggests slot is primary.
        // However, for clean re-rendering on attribute change (like href), we should handle the structure change.

        const elementType = href ? 'a' : 'button';
        const hrefAttr = href ? `href="${href}"` : '';

        this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
        }
        a, button {
          background-color: var(--app-button-bg, #eee);
          color: var(--app-button-color, #000);
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          font-family: inherit;
          font-size: inherit;
        }
        a:hover, button:hover {
          background-color: var(--app-button-bg-hover, #333);
          color: var(--app-button-color-hover, #fff);
        }
      </style>
      <${elementType} ${hrefAttr}>
        <slot name="label">Click Me</slot>
      </${elementType}>
    `;
    }
}

customElements.define('app-button', AppButton);
