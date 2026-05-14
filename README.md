# Rótulos UCR — Web Components

Tres Web Components reutilizables para los rótulos institucionales de la UCR.  
Cada componente usa **Shadow DOM**, **CSS custom properties**, **slots** y **CSS parts**.

---

## Estructura del proyecto

```
proyecto/
├── index.html
├── main.js
├── css/
│   └── global.css
├── js/
│   ├── RotuloOficinas.js
│   ├── LineaOficina.js
│   └── RotuloCampana.js
└── assets/
    └── images/
```

---

## `<rotulo-oficinas>`

Rótulo de lista de dependencias con pie institucional.

### Uso básico

```html
<rotulo-oficinas footer="UCR">
    <linea-oficina>Aulas 5, 6, 7</linea-oficina>
    <linea-oficina>Apoyo Informático</linea-oficina>
    <linea-oficina>Laboratorio 1 y 2</linea-oficina>
</rotulo-oficinas>
```

### Atributos

| Atributo | Tipo   | Por defecto | Descripción                  |
|----------|--------|-------------|------------------------------|
| `footer` | string | `"UCR"`     | Texto del pie del componente |

### Slots

| Slot      | Descripción                                          |
|-----------|------------------------------------------------------|
| (default) | Acepta elementos `<linea-oficina>` como filas        |

### CSS Parts

Estiliza partes internas desde tu CSS global con `::part()`:

```css
/* Cambia el pie de cualquier rotulo-oficinas */
rotulo-oficinas::part(footer) {
    background-color: #003399;
    color: #FFD700;
    font-size: 3rem;
}
```

| Part     | Elemento            |
|----------|---------------------|
| `footer` | Pie con el texto UCR |

### Variables CSS

Define las variables en el selector del elemento o en `:root`:

```css
rotulo-oficinas {
    --ro-bg:           #001a5e;   /* Fondo del rótulo y las filas        */
    --ro-text:         #ffffff;   /* Color del texto de las filas        */
    --ro-divider:      #ffffff;   /* Color del borde entre filas         */
    --ro-footer-bg:    #ffffff;   /* Fondo del pie                       */
    --ro-footer-text:  #001a5e;   /* Color del texto del pie             */
    --ro-font:         'Segoe UI', Roboto, sans-serif;
    --ro-item-size:    1.35rem;   /* Tamaño de fuente de las filas       */
    --ro-footer-size:  2.6rem;    /* Tamaño de fuente del pie            */
    --ro-width:        540px;     /* Ancho del rótulo                    */
    --ro-shadow:       0 20px 30px -12px rgba(0,0,0,.35);
}
```

### Ejemplo de personalización completa

```css
/* Variante verde oscuro */
rotulo-oficinas.verde {
    --ro-bg:          #1a4a1a;
    --ro-footer-bg:   #90EE90;
    --ro-footer-text: #1a4a1a;
    --ro-divider:     #90EE90;
    --ro-width:       640px;
}
```

```html
<rotulo-oficinas class="verde" footer="CITA">
    <linea-oficina>Sala de Reuniones</linea-oficina>
</rotulo-oficinas>
```

---

## `<linea-oficina>`

Fila individual del rótulo de oficinas. Se usa siempre dentro de `<rotulo-oficinas>`.

### Uso

```html
<linea-oficina>Coordinación Informática</linea-oficina>
```

### CSS Parts

```css
linea-oficina::part(linea) {
    letter-spacing: 2px;
    text-transform: uppercase;
}
```

| Part    | Elemento           |
|---------|--------------------|
| `linea` | Contenedor de texto |

> Las variables `--ro-*` definidas en el padre `<rotulo-oficinas>` son heredadas automáticamente por cada `<linea-oficina>`.

---

## `<rotulo-campana>`

Rótulo de campaña institucional con imágenes, logos y sello.

### Uso básico

```html
<rotulo-campana
    titulo="LA SEDE\nTE ACOMPAÑA"
    frase="El respeto no se negocia"
    frase-bold="¡Para ya de acosar!"
    sigla-1="UCR"  nombre-1="Universidad de Costa Rica"
    sigla-2="SG"   nombre-2="Sede Guanacaste"
    sello="✦ compromiso con el buen trato ✦"
>
    <!-- slot="imagenes": coloca tus imágenes aquí -->
    <img slot="imagenes" src="assets/images/foto1.png" alt="Persona 1">
    <img slot="imagenes" src="assets/images/foto2.png" alt="Persona 2">
</rotulo-campana>
```

### Atributos

| Atributo     | Descripción                                         |
|--------------|-----------------------------------------------------|
| `titulo`     | Título principal. Usa `\n` para saltos de línea     |
| `frase`      | Primera línea de la frase de respeto               |
| `frase-bold` | Segunda línea, en negrita y mayor tamaño            |
| `sigla-1`    | Sigla de la primera entidad (fallback del slot)     |
| `nombre-1`   | Nombre completo de la primera entidad               |
| `sigla-2`    | Sigla de la segunda entidad (fallback del slot)     |
| `nombre-2`   | Nombre completo de la segunda entidad               |
| `sello`      | Texto del sello ético inferior (fallback del slot)  |

### Slots

| Slot        | Descripción                                                            |
|-------------|------------------------------------------------------------------------|
| `imagenes`  | Imágenes centrales. Usa `<img slot="imagenes">` directamente          |
| `logos`     | Reemplaza las entidades generadas por atributos con markup propio      |
| `sello`     | Reemplaza el texto del sello con contenido HTML personalizado          |

#### Ejemplo — slot `logos` personalizado

```html
<rotulo-campana titulo="CAMPAÑA\nESPECIAL" frase="Texto" frase-bold="Subtexto">
    <img slot="imagenes" src="foto.png" alt="foto">

    <!-- Reemplaza los logos generados por atributos -->
    <div slot="logos" style="display:flex;gap:20px;justify-content:center">
        <img src="logo-ucr.svg"  alt="UCR" style="height:48px">
        <img src="logo-sede.svg" alt="Sede" style="height:48px">
    </div>

    <!-- Sello personalizado con emoji -->
    <span slot="sello">🌿 por un campus seguro 🌿</span>
</rotulo-campana>
```

### CSS Parts

```css
rotulo-campana::part(titulo) {
    font-size: 3rem;
    color: #000;
}

rotulo-campana::part(frase-bold) {
    font-size: 2rem;
}

rotulo-campana::part(sello) {
    font-size: 1rem;
    opacity: 1;
}
```

| Part        | Elemento                          |
|-------------|-----------------------------------|
| `contenido` | Contenedor principal interior     |
| `titulo`    | El `<p>` con el título principal  |
| `frase`     | Primera línea de la frase         |
| `frase-bold`| Segunda línea en negrita          |
| `imagenes`  | Wrapper de las imágenes           |
| `logos`     | Wrapper de los logos              |
| `entidad`   | Cada bloque de entidad            |
| `sigla`     | Texto de sigla (UCR, SG…)         |
| `nombre`    | Texto de nombre de entidad        |
| `sello`     | Pie con el sello ético            |

### Variables CSS

```css
rotulo-campana {
    --rc-bg:               #FFDE59;  /* Fondo del componente                  */
    --rc-text:             #4b1e7c;  /* Color de textos principales           */
    --rc-text-dark:        #2c1a4a;  /* Color de textos secundarios           */
    --rc-divider:          #b87c3a;  /* Borde superior de la sección logos    */
    --rc-sigla-bg:         rgba(75,30,124,0.10); /* Fondo de la pastilla sigla */

    --rc-font:             'Segoe UI', Roboto, sans-serif;
    --rc-titulo-size:      2.3rem;
    --rc-frase-size:       1.45rem;
    --rc-frase-bold-size:  1.55rem;
    --rc-sigla-size:       2rem;
    --rc-nombre-size:      0.9rem;
    --rc-sello-size:       0.75rem;

    --rc-width:            540px;
    --rc-padding:          36px 28px 32px;
    --rc-gap-logos:        28px;
    --rc-shadow:           0 20px 30px -12px rgba(0,0,0,.3);
}
```

### Ejemplo de personalización completa

```css
/* Variante azul oscuro para otra sede */
rotulo-campana.sede-san-jose {
    --rc-bg:           #001a5e;
    --rc-text:         #FFD700;
    --rc-text-dark:    #ffffff;
    --rc-divider:      #FFD700;
    --rc-sigla-bg:     rgba(255,215,0,0.15);
    --rc-width:        600px;
}
```

```html
<rotulo-campana class="sede-san-jose"
    titulo="SAN JOSÉ\nTE CUIDA"
    frase="Tolerancia cero al acoso"
    frase-bold="¡Denunciá ya!"
    sigla-1="UCR" nombre-1="Sede San José"
>
    <img slot="imagenes" src="foto-sj.png" alt="Campus San José">
</rotulo-campana>
```

---

## Referencia rápida de variables

| Variable              | Componente         | Qué controla                    |
|-----------------------|--------------------|---------------------------------|
| `--ro-bg`             | rotulo-oficinas    | Fondo del rótulo                |
| `--ro-footer-bg`      | rotulo-oficinas    | Fondo del pie                   |
| `--ro-width`          | rotulo-oficinas    | Ancho total                     |
| `--rc-bg`             | rotulo-campana     | Fondo del rótulo                |
| `--rc-text`           | rotulo-campana     | Color de textos principales     |
| `--rc-divider`        | rotulo-campana     | Color del separador de logos    |
| `--rc-width`          | rotulo-campana     | Ancho total                     |
| `--rc-titulo-size`    | rotulo-campana     | Tamaño del título               |