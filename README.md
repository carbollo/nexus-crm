# NEXUS CRM

CRM funcional con contactos, pipeline de ventas, tareas, calendario, inbox y persistencia de datos.

## Desarrollo local

```bash
npm install
npm start
```

Abre http://localhost:3000

Los datos se guardan en la carpeta `data/` (creada automáticamente).

## Despliegue en Railway con memoria permanente

1. **Crea un proyecto en [Railway](https://railway.app)** y conecta este repositorio.

2. **Variable de entorno** (opcional si usas volumen):
   - `DATA_PATH=/data` — para usar el volumen persistente.

3. **Volumen persistente** (recomendado):
   - En tu servicio Railway → **Variables** → pestaña **Volumes**.
   - Clic en **Add Volume**.
   - Mount Path: `/data`
   - Así los datos sobreviven a redespliegues.

4. **Puerto**: Railway inyecta `PORT`; el servidor lo usa automáticamente.

5. **Desplegar**: con cada push a la rama conectada, Railway vuelve a desplegar.

## Estructura

- `index.html` — Frontend del CRM (todo en uno).
- `server.js` — API Express: sirve el front y guarda estado en JSON.
- `data/state.json` — Estado persistido (contactos, deals, tareas, etc.). En Railway usa el volumen en `/data`.

## API

- `GET /api/state` — Devuelve el estado guardado (404 si no hay nada).
- `POST /api/state` — Guarda el estado (body: JSON con todo el estado del CRM).
- `GET /api/health` — Comprueba que el servidor y la ruta de datos responden.
