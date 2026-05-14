export class LineaOficina extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    render() {
        this.shadowRoot.innerHTML = `
        <style>
            :host {
                /* Hereda variables del padre si están definidas */
                --lo-bg:       var(--ro-bg,      #001a5e);
                --lo-text:     var(--ro-text,     #ffffff);
                --lo-divider:  var(--ro-divider,  #ffffff);
                --lo-size:     var(--ro-item-size, 1.35rem);
                --lo-padding:  var(--ro-item-padding, 18px 28px);
                --lo-font:     var(--ro-font, 'Segoe UI', Roboto, sans-serif);

                display: block;
                width: 100%;
                padding: var(--lo-padding);
                font-family: var(--lo-font);
                font-weight: 700;
                font-size: var(--lo-size);
                letter-spacing: 0.5px;
                color: var(--lo-text);
                background-color: var(--lo-bg);
                border-bottom: 3px solid var(--lo-divider);
                line-height: 1.3;
                box-sizing: border-box;
            }
        </style>
        <!-- part="linea" → personalizable con ::part(linea) desde fuera -->
        <span part="linea"><slot></slot></span>
        `;
    }
}

customElements.define('linea-oficina', LineaOficina);