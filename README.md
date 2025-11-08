# Eslim Salon - Sitio Web Profesional

Sitio web profesional para salón de barbería con diseño moderno, elegante y completamente responsive.

## 🎨 Características de Diseño

- **Paleta de Colores**: Esquema oscuro sofisticado con acentos dorados y marrones
  - Fondo principal: `#1a1a1a` (Charcoal)
  - Acentos de madera: `#8B4513` (Wood)
  - Acentos dorados: `#D4AF37` (Gold)

- **Tipografía**: Fuente Inter para todo el texto, con jerarquía clara y legible

- **Estilo General**: 
  - Bordes redondeados en todos los elementos interactivos
  - Sombras sutiles y efectos de transición suaves
  - Diseño completamente responsive

## 📁 Estructura del Proyecto

```
.
├── index.html      # Página principal con toda la estructura HTML
├── script.js       # Funcionalidad JavaScript (smooth scrolling, menú móvil)
└── README.md       # Documentación del proyecto
```

## 🚀 Funcionalidades

### Navegación
- **Header fijo y sticky** con logo y menú de navegación
- **Menú hamburguesa** para dispositivos móviles con overlay de pantalla completa
- **Smooth scrolling** automático a todas las secciones

### Secciones Incluidas

1. **Hero Section** (`#home`)
   - Imagen de fondo de alta calidad
   - Headline principal: "THE ART OF GROOMING"
   - CTA destacado: "BOOK NOW"

2. **Services & Pricing** (`#services`)
   - Lista estructurada de servicios con precios
   - Cards interactivas con efectos hover

3. **The Barbers / Team** (`#team`)
   - Grid responsive de cards de barberos
   - 1 columna en móvil, 3 columnas en desktop

4. **Gallery / Portfolio** (`#gallery`)
   - Grid de imágenes cuadradas (aspect ratio 1:1)
   - Efectos hover en cada imagen

5. **Location & Hours** (`#contact`)
   - Horarios de atención
   - Dirección completa
   - Placeholder de mapa

6. **Booking Section** (`#booking`)
   - Sección de contacto y reservas
   - Enlaces a teléfono y email

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **Tailwind CSS**: Framework CSS vía CDN para estilos
- **JavaScript Vanilla**: Funcionalidad interactiva sin dependencias
- **Google Fonts**: Fuente Inter

## 📱 Responsive Design

El sitio está completamente optimizado para:
- **Móviles**: Menú hamburguesa, layout de 1 columna
- **Tablets**: Layout intermedio adaptativo
- **Desktop**: Layout completo con 3 columnas y navegación horizontal

## 🎯 Funcionalidades JavaScript

### Smooth Scrolling
- Todos los enlaces de navegación hacen scroll suave a sus secciones
- Compensa automáticamente la altura del header fijo

### Menú Móvil
- Toggle del menú hamburguesa
- Overlay de pantalla completa
- Cierre automático al hacer clic en un enlace
- Cierre con tecla Escape
- Cierre automático al redimensionar ventana

### Mejoras de UX
- Efectos hover en todos los elementos interactivos
- Transiciones suaves en todas las interacciones
- Header con sombra dinámica al hacer scroll

## 📝 Uso

1. Abre `index.html` en tu navegador
2. El sitio funciona completamente sin necesidad de servidor
3. Todas las dependencias (Tailwind CSS, Google Fonts) se cargan vía CDN

## 🔧 Personalización

### Cambiar Colores
Los colores personalizados están definidos en la configuración de Tailwind dentro de `index.html`:

```javascript
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'charcoal': '#1a1a1a',
                'wood': '#8B4513',
                'gold': '#D4AF37',
            }
        }
    }
}
```

### Agregar Contenido
- **Servicios**: Agregar nuevos items en la sección `#services`
- **Barberos**: Agregar nuevas cards en la sección `#team`
- **Galería**: Agregar nuevas imágenes en la sección `#gallery`

## 📄 Licencia

© 2024 Eslim Salon. Todos los derechos reservados.

