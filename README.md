# SK Soluciones Prácticas — Plataforma Web Forense

> **"Las Matemáticas de la Justicia"**  
> Investigación Especializada y Reconstrucción Técnica en Siniestros Viales

---

## 📁 Estructura del Proyecto

```
/
├─ index.html                      → Landing page principal
├─ contacto.html                   → Formulario de radicación
├─ hipotesis.html                  → Explorador de hipótesis IPAT
├─ faq.html                        → Preguntas frecuentes
├─ 404.html                        → Página de error personalizada
├─ .htaccess                       → Seguridad y redirecciones
├─ robots.txt                      → Control de indexación
├─ sitemap.xml                     → Mapa del sitio para SEO
├─ POLITICA-DE-PRIVACIDAD.html     → Política de privacidad (web)
├─ TRATAMIENTO-DE-DATOS.html       → Tratamiento de datos (web)
├─ TERMINOS-Y-CONDICIONES.html     → Términos y condiciones (web)
├─ AVISO-LEGAL.html                → Aviso legal (web)
├─ POLITICA-DE-PRIVACIDAD.md       → Política de privacidad (markdown)
├─ TRATAMIENTO-DE-DATOS.md         → Tratamiento de datos (markdown)
├─ TERMINOS-Y-CONDICIONES.md       → Términos y condiciones (markdown)
├─ AVISO-LEGAL.md                  → Aviso legal (markdown)
├─ README.md                       → Este archivo
├─ Tema_Matematicas_Justicia.md    → Documentación del tema visual
│
├─ /core
│  ├─ /css
│  │  ├─ style.css                 → Estilos principales (Genesis theme)
│  │  └─ modern_ui.css             → Componentes UI avanzados
│  ├─ /js
│  │  ├─ main.js                   → Motor de interacción principal
│  │  ├─ modern_ui.js              → Navegación pill y acordeones
│  │  ├─ hacker-status.js          → Barra de estado del footer
│  │  ├─ certificate-validator.js  → Validador de certificados Hash
│  │  └─ hypotheses-app.js         → Motor de hipótesis IPAT
│  ├─ /php
│  │  └─ contact-handler.php       → Handler del formulario (AJAX)
│  ├─ /data
│  │  └─ Codigos-HASH-MD5-*.csv    → Base de datos de certificados
│  └─ /assets                      → Recursos adicionales
│
├─ /img                            → Imágenes del sitio
├─ Sk_.png                         → Logo watermark
├─ sk White.png                    → Logo blanco (header/footer)
├─ sk Black.png                    → Logo negro
└─ sk blue.png                     → Logo azul
```

---

## 🚀 Cómo Ejecutar en Local

### Opción 1: Servidor PHP local
```bash
cd sk_rescue_v1.3_Production_Fixed
php -S localhost:8000
```
Abrir: `http://localhost:8000`

### Opción 2: Live Server (VS Code)
1. Instalar extensión "Live Server"
2. Click derecho en `index.html` → "Open with Live Server"

### Opción 3: XAMPP/WAMP
1. Copiar la carpeta a `htdocs/`
2. Abrir: `http://localhost/sk_rescue_v1.3_Production_Fixed/`

> **Nota:** El formulario de contacto requiere PHP para funcionar. En modo estático solo funciona el frontend.

---

## ✏️ Cómo Editar Textos Clave

### Cambiar el Hero Principal
Archivo: `index.html` → Buscar `<!-- BLOQUE 1 · HERO -->`
- Título: Línea del `<h1 class="hero-headline">`
- Subtítulo: `<p>` siguiente al h1
- Botones CTA: `<a href=...class="btn-solid">`

### Cambiar Teléfonos / Correos
Archivo: `index.html` o `contacto.html` → Buscar "311 258 1030"
Los teléfonos aparecen en:
- Sección de contacto (bloque 11)
- Footer (todas las páginas)
- WhatsApp flotante (`wa.me/573112581030`)

### Cambiar información del Footer
El footer se repite en **todas las páginas**. Para cambiar teléfonos, emails o ubicación, editar el `<footer>` en cada archivo `.html`.

---

## ❓ Cómo Modificar FAQ

Archivo: `faq.html`

Cada pregunta sigue esta estructura:
```html
<div class="premium-accordion dark">
    <div class="accordion-header">
        <h3>¿Tu pregunta aquí?</h3>
        <div class="accordion-icon"><i class="fa-solid fa-plus"></i></div>
    </div>
    <div class="accordion-content">
        <p>Tu respuesta aquí.</p>
    </div>
</div>
```

Para agregar una nueva pregunta, duplicar el bloque y modificar el texto.

---

## 📊 Cómo Actualizar Hipótesis

Archivo principal: `core/js/hypotheses-app.js`

Las hipótesis están embebidas en el archivo JavaScript como un array. Para agregar/modificar:
1. Buscar el array de datos
2. Agregar objetos con la estructura `{ code, actor, hypothesis, description }`

Archivo CSV de referencia: `core/data/Codigos-HASH-MD5-Capacitaciones.csv`

---

## 📬 Cómo Revisar el Formulario de Contacto

### Frontend: `index.html` y `contacto.html`
- Formulario con ID `#contact-form`
- Captcha matemático dinámico
- Honeypot anti-bot (campo oculto)
- Validación HTML5 + JavaScript

### Backend: `core/php/contact-handler.php`
- Rate limiting (30 seg entre envíos)
- Sanitización con `htmlspecialchars` + `strip_tags`
- Validación de email con `FILTER_VALIDATE_EMAIL`
- Bloqueo de patrones XSS/SQLi
- Logging de errores

---

## 🌐 Preparar Despliegue

### Para Hosting Tradicional (cPanel)
1. Subir toda la carpeta al `public_html/`
2. Verificar que `.htaccess` esté activo
3. Verificar que PHP esté habilitado
4. Probar el formulario de contacto

### Para GitHub Pages (futuro)
1. El formulario PHP **no funcionará** en GitHub Pages
2. Considerar alternativas como Formspree o Netlify Forms
3. El resto del sitio es 100% estático y compatible

### Checklist pre-despliegue
- [ ] Verificar todos los enlaces internos
- [ ] Probar formulario de contacto
- [ ] Validar responsive en móvil
- [ ] Revisar consola del navegador (sin errores)
- [ ] Confirmar que sitemap.xml está actualizado
- [ ] Verificar que robots.txt no bloquea páginas importantes

---

## 🛡️ Seguridad Implementada

| Medida | Estado |
|--------|--------|
| HTTPS forzado | ✅ `.htaccess` |
| Content Security Policy | ✅ `.htaccess` |
| HSTS | ✅ 1 año |
| X-Frame-Options | ✅ SAMEORIGIN |
| Anti-XSS headers | ✅ |
| Honeypot anti-bot | ✅ Formulario |
| Captcha matemático | ✅ Formulario |
| Rate limiting | ✅ PHP (30s) |
| Sanitización input | ✅ Frontend + Backend |
| Directory listing off | ✅ `.htaccess` |
| Archivos sensibles protegidos | ✅ `.htaccess` |
| PHP errors ocultos | ✅ Producción |

---

## 📋 Tecnologías

- **HTML5** semántico con SEO optimizado
- **CSS3** con variables CSS, glassmorphism, gradientes
- **JavaScript** vanilla (ES6+) sin frameworks
- **PHP** para handler de formulario
- **Font Awesome 6.5** para iconografía
- **Google Fonts** (Inter + Roboto Mono)
- **Schema.org** (JSON-LD) para datos estructurados

---

## 📝 Créditos

- **Diseño & Desarrollo:** PrismaLab_ARM64
- **Cliente:** SK Soluciones Prácticas
- **Ubicación:** Villavicencio, Meta — Colombia
- **Año:** 2026

---

> ⚠️ **No publicar en GitHub sin autorización explícita del cliente.**
