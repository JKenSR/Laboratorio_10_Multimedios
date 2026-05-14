export class RotuloCampana extends HTMLElement {
    static get observedAttributes() {
        return ['titulo', 'frase', 'frase-bold', 'sigla-1', 'nombre-1',
                'sigla-2', 'nombre-2', 'sello'];
    }

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        const g = (a) => this.getAttribute(a) || '';

        this.shadowRoot.innerHTML = `
        <style>
            /* ── Variables CSS con valores por defecto ── */
            :host {
                /* Colores */
                --rc-bg:              #FFDE59;
                --rc-text:            #4b1e7c;
                --rc-text-dark:       #2c1a4a;
                --rc-divider:         #b87c3a;
                --rc-sigla-bg:        rgba(75, 30, 124, 0.10);

                /* Tipografía */
                --rc-font:            'Segoe UI', Roboto, sans-serif;
                --rc-titulo-size:     2.3rem;
                --rc-frase-size:      1.45rem;
                --rc-frase-bold-size: 1.55rem;
                --rc-sigla-size:      2rem;
                --rc-nombre-size:     0.9rem;
                --rc-sello-size:      0.75rem;

                /* Layout */
                --rc-width:           540px;
                --rc-padding:         36px 28px 32px;
                --rc-shadow:          0 20px 30px -12px rgba(0,0,0,.3);
                --rc-gap-logos:       28px;

                /* Aplicadas al host */
                display: flex;
                flex-direction: column;
                width: var(--rc-width);
                max-width: 100%;
                background-color: var(--rc-bg);
                box-shadow: var(--rc-shadow);
                transition: transform 0.2s ease;
                font-family: var(--rc-font);
            }

            :host(:hover) { transform: translateY(-4px); }

            /* ── Layout interno ── */
            .contenido {
                padding: var(--rc-padding);
                display: flex;
                flex-direction: column;
                flex: 1;
            }

            /* ── Título ── */
            .titulo {
                font-size: var(--rc-titulo-size);
                font-weight: 800;
                color: var(--rc-text);
                letter-spacing: -0.5px;
                line-height: 1.2;
                margin-bottom: 20px;
                text-transform: uppercase;
                text-align: center;
            }

            /* ── Frase ── */
            .frase-wrapper {
                text-align: center;
                margin-bottom: 24px;
            }
            .frase {
                font-size: var(--rc-frase-size);
                font-weight: 700;
                color: var(--rc-text);
                line-height: 1.4;
            }
            .frase-bold {
                display: inline-block;
                margin-top: 8px;
                font-weight: 800;
                font-size: var(--rc-frase-bold-size);
                color: var(--rc-text);
            }

            /* ── Slot de imágenes ── */
            .imagenes-wrapper {
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 24px;
                margin: 20px 0;
                flex-wrap: wrap;
            }
            ::slotted(img) {
                width: auto;
                max-width: 45%;
                max-height: 160px;
                object-fit: contain;
                background: transparent;
                display: block;
            }

            /* ── Slot de logos ── */
            .logos-wrapper {
                display: flex;
                flex-wrap: wrap;
                justify-content: space-evenly;
                align-items: baseline;
                gap: var(--rc-gap-logos);
                margin-top: 20px;
                border-top: 2px solid var(--rc-divider);
                padding-top: 28px;
            }

            /* Entidades construidas desde atributos (fallback del slot) */
            .entidad {
                text-align: center;
                flex: 1;
                min-width: 140px;
            }
            .sigla {
                font-size: var(--rc-sigla-size);
                font-weight: 800;
                color: var(--rc-text-dark);
                letter-spacing: 1px;
                margin-bottom: 8px;
                background: var(--rc-sigla-bg);
                display: inline-block;
                padding: 6px 18px;
                border-radius: 40px;
            }
            .nombre {
                font-size: var(--rc-nombre-size);
                font-weight: 600;
                color: var(--rc-text-dark);
                text-transform: uppercase;
                letter-spacing: .8px;
                line-height: 1.3;
            }

            /* ── Sello ── */
            .sello {
                text-align: center;
                margin-top: 24px;
                font-size: var(--rc-sello-size);
                font-weight: 500;
                color: var(--rc-text);
                opacity: .8;
                letter-spacing: 1px;
            }

            /* ── Responsive ── */
            @media (max-width: 780px) {
                :host {
                    --rc-titulo-size: 1.9rem;
                    --rc-frase-size:  1.25rem;
                    --rc-gap-logos:   20px;
                    --rc-sigla-size:  1.7rem;
                }
            }
            @media (max-width: 580px) {
                :host {
                    --rc-padding:     24px 20px;
                    --rc-titulo-size: 1.7rem;
                }
                ::slotted(img) {
                    max-width: 80%;
                    max-height: 130px;
                }
            }
        </style>

        <div class="contenido" part="contenido">

            <div class="frase-wrapper">
                <p    class="titulo"     part="titulo">${g('titulo').replace(/\\n/g, '<br>')}</p>
                <span class="frase"      part="frase">${g('frase')}</span><br>
                <span class="frase-bold" part="frase-bold">${g('frase-bold')}</span>
            </div>

            <!--
                SLOT "imagenes"
                Pon aquí tus <img slot="imagenes"> directamente en el HTML.
            -->
            <div class="imagenes-wrapper" part="imagenes">
                <slot name="imagenes"></slot>
            </div>

            <!--
                SLOT "logos"
                Fallback: entidades generadas desde atributos sigla-N / nombre-N.
                Puedes reemplazarlas con markup propio usando slot="logos".
            -->
            <div class="logos-wrapper" part="logos">
                <slot name="logos">
                    ${g('sigla-1') ? `
                    <div class="entidad" part="entidad">
                        <div class="sigla"  part="sigla">${g('sigla-1')}</div>
                        <div class="nombre" part="nombre">${g('nombre-1')}</div>
                    </div>` : ''}
                    ${g('sigla-2') ? `
                    <div class="entidad" part="entidad">
                        <div class="sigla"  part="sigla">${g('sigla-2')}</div>
                        <div class="nombre" part="nombre">${g('nombre-2')}</div>
                    </div>` : ''}
                </slot>
            </div>

            <!--
                SLOT "sello"
                Fallback: texto del atributo sello="".
            -->
            <div class="sello" part="sello">
                <slot name="sello">${g('sello')}</slot>
            </div>

        </div>
        `;
    }
}

customElements.define('rotulo-campana', RotuloCampana);