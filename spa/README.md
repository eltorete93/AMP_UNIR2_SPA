## SPA Librería Universitaria Nexus

Aplicación web desarrollada con React + Vite para la asignatura **Aplicaciones Móviles Multiplataforma (UNIR)**. Consume la API simulada creada en la Actividad 1 y está preparada para desplegarse en **Vercel**.

---

### 📁 Estructura de rutas principales
- `/` Landing
- `/catalogo` Catálogo de libros (GET `/libros`)
- `/libro/:id` Detalle de libro (GET `/libros/:id`)
- `/coworking` Información del espacio de co-working
- `/cafeteria` Información de la cafetería
- `/login` Pantalla de autenticación
- `/perfil` Ruta protegida (requiere login)

La navegación se gestiona con React Router 7, se utilizan `useState`, `useEffect`, `useContext` y un custom hook `useFetch` para consumir la API mock.

---

### 🧑‍💻 Ejecución local
1. Instalar dependencias
   ```bash
   npm install
   ```
2. Configurar la API mock creando un archivo `.env` (no se versiona) con:
   ```bash
   VITE_API_BASE=https://mock.apidog.com/m1/1086493-1075806-default
   ```
   Para desarrollo local con otra URL, ajusta el valor según corresponda.
3. Arrancar servidor de desarrollo (con hot reload)
   ```bash
   npm run dev
   ```
4. Generar build de producción
   ```bash
   npm run build
   ```
5. Probar la build generada
   ```bash
   npm run preview
   ```
   La aplicación quedará disponible en `http://127.0.0.1:4173`.

---

### ☁️ Despliegue en Vercel
1. **Subir a GitHub** la carpeta `spa` (sin `node_modules` ni `dist`).
2. En [Vercel](https://vercel.com/): `New Project` → `Import Git Repository` → selecciona el repositorio.
3. Configurar los valores del proyecto:
   - **Framework Preset**: Vite (detectado automáticamente gracias a `vercel.json`).
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install` (por defecto).
4. **Variables de entorno** (Environment Variables):
   - `VITE_API_BASE=https://mock.apidog.com/m1/1086493-1075806-default`
5. Lanzar el primer deploy. Vercel generará una URL tipo: `https://amp-unir-spa.vercel.app` (ejemplo).
6. Para despliegues desde local puedes usar:
   ```bash
   npm run deploy
   ```
   (Necesitas tener la CLI de Vercel instalada y haber ejecutado `vercel login`).

Tras el despliegue, prueba las vistas listadas arriba y confirma que las peticiones a `/catalogo` y `/libro/:id` cargan datos desde la API de Apidog.

---

### 🧪 Validación de la entrega
- `npm run build` debe completarse sin errores (ya validado).
- `npm run preview` sirve para comprobar la build que se deploya en Vercel.
- Anotar la URL pública final (`https://…vercel.app`) en la documentación del laboratorio y en la vídeo-memoria.

---

### 📄 Archivos relevantes
- `.env.example` – referencia de variables de entorno para desarrollo.
- `.env.production` – variables utilizadas por Vercel.
- `vercel.json` – configuración de build/output para despliegue automático.
- `vite.config.ts` – configuración de Vite con `base: '/'`.

---

### ✅ Checklist rápido
- [x] SPA con landing + 5 vistas + login
- [x] Ruta protegida `/perfil`
- [x] Custom hook `useFetch`
- [x] Hooks principales (`useState`, `useEffect`, `useContext`)
- [x] Consumo de API mock (Apidog)
- [x] Preparada para despliegue en Vercel
