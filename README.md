# Kaizen São Paulo - Landing Page

## 🌟 Descripción / Descrição

Landing page profesional para **Kaizen São Paulo** con diseño moderno, responsive y bilingüe (Español/Portugués).

Landing page profissional para **Kaizen São Paulo** com design moderno, responsivo e bilíngue (Espanhol/Português).

## ✨ Características / Características

- ✅ Diseño responsive (móvil, tablet, desktop)
- ✅ Bilingüe: Español y Portugués
- ✅ Sección de servicios interactiva con 6 tipos de trabajo
- ✅ Galería de fotos con filtros
- ✅ Modelo 3D interactivo
- ✅ Formulario de contacto funcional
- ✅ Animaciones suaves y modernas
- ✅ Optimizado para SEO
- ✅ Accesibilidad mejorada

## 📁 Estructura del Proyecto / Estrutura do Projeto

```
kaizen-sao-paulo/
│
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # JavaScript interactivo
├── README.md           # Este archivo
│
└── images/             # Carpeta para tus fotos (crear)
    ├── proyecto1.jpg
    ├── proyecto2.jpg
    └── ...
```

## 🚀 Cómo Usar / Como Usar

### 1. Abrir la página / Abrir a página

Simplemente abre el archivo `index.html` en tu navegador web favorito.

Simplesmente abra o arquivo `index.html` no seu navegador favorito.

### 2. Agregar tus fotos / Adicionar suas fotos

**IMPORTANTE:** Actualmente la galería usa imágenes de ejemplo de internet. Para usar tus propias fotos:

**IMPORTANTE:** Atualmente a galeria usa imagens de exemplo da internet. Para usar suas próprias fotos:

1. Crea una carpeta llamada `images` dentro de `kaizen-sao-paulo/`
2. Copia tus fotos de la carpeta "proyectos de mejoras 525" a la carpeta `images/`
3. Abre el archivo `index.html` en un editor de texto
4. Busca las líneas que contienen `https://images.unsplash.com/` (líneas 186-234 aproximadamente)
5. Reemplaza las URLs por las rutas de tus fotos, por ejemplo:
   ```html
   <img src="images/tu-foto-1.jpg" alt="Proyecto Industrial 1">
   ```

### 3. Configurar el formulario de contacto / Configurar o formulário de contato

El formulario actualmente simula el envío. Para que funcione realmente:

O formulário atualmente simula o envio. Para que funcione realmente:

**Opción 1: EmailJS (Recomendado / Recomendado)**
1. Regístrate en [EmailJS](https://www.emailjs.com/)
2. Configura un servicio de email
3. Obtén tu Service ID, Template ID y Public Key
4. Reemplaza la función `simulateEmailSend()` en `script.js` con el código de EmailJS

**Opción 2: Formspree**
1. Regístrate en [Formspree](https://formspree.io/)
2. Crea un nuevo formulario
3. Agrega el endpoint a tu formulario HTML

**Opción 3: Backend propio**
1. Crea un servidor backend (Node.js, PHP, Python, etc.)
2. Configura el envío de emails con nodemailer, PHPMailer, etc.
3. Actualiza el formulario para enviar a tu API

## 🎨 Personalización / Personalização

### Cambiar colores / Mudar cores

Edita las variables CSS en `styles.css` (líneas 9-17):

```css
:root {
    --primary-color: #1a73e8;      /* Color principal */
    --secondary-color: #34a853;    /* Color secundario */
    --accent-color: #fbbc04;       /* Color de acento */
    /* ... */
}
```

### Modificar servicios / Modificar serviços

Edita la sección de servicios en `index.html` (líneas 70-145) para agregar, eliminar o modificar servicios.

### Cambiar textos / Mudar textos

Todos los textos tienen atributos `data-es` (español) y `data-pt` (portugués). Modifícalos según necesites.

## 📧 Contacto / Contato

Email: technobonal@gmail.com

## 🔧 Tecnologías Utilizadas / Tecnologias Utilizadas

- HTML5
- CSS3 (Flexbox, Grid, Animations)
- JavaScript (ES6+)
- Font Awesome (iconos)

## 📱 Compatibilidad / Compatibilidade

- ✅ Chrome
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera
- ✅ Navegadores móviles / Navegadores móveis

## 🎯 Próximos Pasos / Próximos Passos

1. [ ] Agregar fotos reales del proyecto / Adicionar fotos reais do projeto
2. [ ] Configurar servicio de email real / Configurar serviço de email real
3. [ ] Agregar más proyectos a la galería / Adicionar mais projetos à galeria
4. [ ] Optimizar imágenes para web / Otimizar imagens para web
5. [ ] Configurar dominio personalizado / Configurar domínio personalizado
6. [ ] Agregar Google Analytics / Adicionar Google Analytics

## 📝 Notas Importantes / Notas Importantes

- Las imágenes actuales son placeholders de Unsplash
- El formulario simula el envío (necesita configuración real)
- El modelo 3D es un cubo animado (puede reemplazarse con modelos más complejos)
- Todos los textos son editables en el HTML

## 🆘 Soporte / Suporte

Si necesitas ayuda o tienes preguntas, contacta a:

Se precisar de ajuda ou tiver dúvidas, entre em contato:

📧 technobonal@gmail.com

---

**Desarrollado con ❤️ para Kaizen São Paulo**

**Desenvolvido com ❤️ para Kaizen São Paulo**