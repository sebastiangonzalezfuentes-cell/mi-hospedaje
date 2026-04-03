# Casa Hospedaje - Instrucciones de instalación

## 1. Instalar Node.js
Ve a https://nodejs.org y descarga la versión LTS (v20 o superior).

## 2. Instalar dependencias
Abre una terminal en esta carpeta y ejecuta:
```
npm install
```

## 3. Configurar variables de entorno
Copia el archivo `.env.example` a `.env`:
```
copy .env.example .env
```
Luego edita `.env` con tus datos reales.

## 4. Iniciar servidor de desarrollo
```
npm run dev
```
El sitio estará disponible en http://localhost:4321

## 5. Construir para producción
```
npm run build
```

---

## Personalización rápida

### Cambiar nombre del hospedaje
Busca "Casa Hospedaje" en todos los archivos y reemplaza con tu nombre.

### Cambiar número de WhatsApp
Busca "56912345678" y reemplaza con tu número (sin el +).

### Cambiar precios
Edita el array `rooms` en `src/pages/index.astro` y `src/pages/habitaciones.astro`.

### Agregar fotos
Coloca tus imágenes en `public/images/` con estos nombres:
- `hero.jpg` — foto principal del hero
- `habitacion-simple.jpg`
- `habitacion-doble.jpg`
- `habitacion-triple.jpg`

### Activar envío de emails (Resend)
1. Crea cuenta gratis en https://resend.com
2. Obtén tu API key
3. Agrégala en `.env`: `RESEND_API_KEY=re_xxxxxx`
4. Descomenta el código en `src/pages/api/reserva.ts` y `src/pages/api/contacto.ts`

### Deploy gratuito en Vercel
1. Sube el proyecto a GitHub
2. Ve a https://vercel.com e importa el repositorio
3. Agrega las variables de entorno en Vercel
4. ¡Listo!

---

## Colores (tailwind.config.mjs)
- Verde principal: `#2C5F2E`
- Verde claro: `#97BC62`
- Naranja acento: `#F4A261`
- Fondo crema: `#FDF6EC`
