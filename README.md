# Mundial 26 · El Banquillo

Juego de gestión del Mundial 2026 hecho en React. Dos modos: dirige una selección real o crea tu equipo fantasy y métete en el torneo.

---

## Probarlo en tu ordenador (opcional)

Necesitas tener Node.js instalado (https://nodejs.org). Luego, dentro de esta carpeta:

```bash
npm install      # solo la primera vez
npm run dev      # abre http://localhost:5173
```

---

## Subirlo a Vercel (gratis, online)

### Opción A — con GitHub (recomendada, se actualiza sola)

1. Crea un repositorio nuevo en https://github.com (por ejemplo `mundial26`).
2. Sube esta carpeta al repo. Desde la terminal, dentro de la carpeta:

   ```bash
   git init
   git add .
   git commit -m "Mundial 26"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/mundial26.git
   git push -u origin main
   ```

3. Entra en https://vercel.com y regístrate con tu cuenta de GitHub (gratis).
4. Pulsa **Add New → Project**, elige el repo `mundial26` y dale a **Import**.
5. Vercel detecta Vite automáticamente. No tienes que tocar nada:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Pulsa **Deploy**. En un minuto tendrás una URL pública tipo
   `https://mundial26.vercel.app` para jugar y compartir.

A partir de ahí, cada `git push` que hagas actualiza la web sola.

### Opción B — sin GitHub (arrastrar y soltar)

1. Genera la versión compilada:

   ```bash
   npm install
   npm run build
   ```

   Esto crea una carpeta `dist/`.

2. Instala la herramienta de Vercel y despliega:

   ```bash
   npm i -g vercel
   vercel --prod
   ```

   La primera vez te pedirá iniciar sesión y confirmar un par de cosas (acepta los valores por defecto).

---

## Notas

- Los datos de jugadores son las convocatorias reales del Mundial 2026. Para un proyecto personal o de portfolio es perfecto; para uso comercial o de alto tráfico habría que revisar licencias de nombres.
- Todo el juego está en `src/Mundial26.jsx`. Es un único archivo: ahí están los datos, el motor de simulación y la interfaz.
