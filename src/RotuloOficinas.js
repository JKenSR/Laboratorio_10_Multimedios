export class RotuloOficinas extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    static get observedAttributes() {
        return ['footer'];
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        const footerText = this.getAttribute('footer') || 'UCR';

        this.shadowRoot.innerHTML = `
        <style>
            /* ── Variables CSS con valores por defecto ── */
            :host {
                /* Colores */
                --ro-bg:            #001a5e;
                --ro-text:          #ffffff;
                --ro-divider:       #ffffff;
                --ro-footer-bg:     #ffffff;
                --ro-footer-text:   #001a5e;

                /* Tipografía */
                --ro-font:          'Segoe UI', Roboto, sans-serif;
                --ro-item-size:     1.35rem;
                --ro-footer-size:   2.6rem;

                /* Layout */
                --ro-width:         540px;
                --ro-item-padding:  18px 28px;
                --ro-shadow:        0 20px 30px -12px rgba(0,0,0,.35);

                /* Aplicadas al host */
                display: flex;
                flex-direction: column;
                width: var(--ro-width);
                max-width: 100%;
                background-color: var(--ro-bg);
                box-shadow: var(--ro-shadow);
                transition: transform 0.2s ease;
            }

            :host(:hover) { transform: translateY(-4px); }

            /* Estiliza elementos sloteados desde dentro */
            ::slotted(linea-oficina) {
                display: block;
                width: 100%;
                box-sizing: border-box;
            }

            /* ── Footer (exposición vía part) ── */
            .ucr-footer {
                background-color: var(--ro-footer-bg);
                text-align: center;
                padding: 18px 12px;
                font-size: var(--ro-footer-size);
                font-weight: 800;
                color: var(--ro-footer-text);
                letter-spacing: 2px;
                font-family: var(--ro-font);
            }

            @media (max-width: 780px) {
                :host { --ro-item-size: 1.2rem; }
                .ucr-footer { font-size: 2.2rem; padding: 14px 12px; }
            }
            @media (max-width: 580px) {
                :host { --ro-item-size: 1rem; }
                .ucr-footer { font-size: 1.9rem; }
            }
        </style>

        <!-- slot por defecto: recibe <linea-oficina> -->
        <slot></slot>

        <!-- part="footer" → personalizable con ::part(footer) desde fuera -->
        <div class="ucr-footer" part="footer">${footerText}</div>
        `;
    }
}

customElements.define('rotulo-oficinas', RotuloOficinas);