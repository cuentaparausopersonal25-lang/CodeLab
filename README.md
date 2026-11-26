# CodeLab

Laboratorio web para practicar HTML, CSS, JavaScript y Python desde el navegador.

## Funciones
- Editores separados para HTML, CSS y JavaScript.
- Vista previa en un `iframe` aislado.
- Consola básica para errores de JavaScript.
- Ejecutor de Python en el navegador mediante Pyodide (WebAssembly).
- Guardar, abrir y borrar proyectos en el almacenamiento local del navegador.
- Diseño adaptable para PC y móviles.

## Ejecutar en Windows
1. Instala Python.
2. Abre CMD dentro de esta carpeta.
3. Ejecuta:
   ```bash
   py -m venv .venv
   .venv\Scripts\activate
   pip install -r requirements.txt
   py app.py
   ```
4. Abre http://127.0.0.1:5000

## Publicar en Render
1. Sube el contenido de esta carpeta a un repositorio de GitHub.
2. En Render, crea un **New Web Service** y conecta el repositorio.
3. Render puede detectar `render.yaml`; si configuras manualmente:
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn app:app`
4. Agrega una variable `SECRET_KEY` con un valor largo y aleatorio si no usas el Blueprint.
5. Despliega.

## Seguridad y límites
- HTML/CSS/JS se muestran dentro de un iframe con sandbox; no se ejecutan en el servidor.
- Python se ejecuta en el navegador usando Pyodide/WebAssembly, no en el servidor Flask. Esto evita que el código Python de los visitantes tenga acceso directo al servidor.
- Pyodide se descarga desde jsDelivr la primera vez y requiere conexión a Internet.
- Los proyectos se guardan en el navegador del usuario (localStorage), no en una cuenta ni sincronizados entre dispositivos.
- Este es un entorno educativo; no está diseñado para alojar sitios públicos ni ejecutar código de producción.
