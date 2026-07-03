# Backend3 - API de Adopciones

API REST desarrollada con Node.js y Express para gestionar adopciones de mascotas.

---

# Repositorio

Repositorio del proyecto (incluye código fuente, tests y Dockerfile):

https://github.com/<usuario>/<repositorio>

---

# Imagen Docker

Imagen publicada en Docker Hub:

https://hub.docker.com/r/<usuario>/backend3

---

# Tecnologías utilizadas

- Node.js 22
- Express
- Jest
- Supertest
- Docker

---

# Instalación

```bash
git clone https://github.com/<usuario>/<repositorio>.git
cd backend3
npm install
```

---

# Ejecutar localmente

```bash
npm start
```

La API quedará disponible en:

```
http://localhost:3000
```

---

# Ejecutar los tests

```bash
npm test
```

---

# Ejecutar con Docker

## Descargar la imagen

```bash
docker pull <usuario>/backend3:latest
```

## Ejecutar el contenedor

```bash
docker run -d -p 3000:3000 --name backend3-container <usuario>/backend3:latest
```

La API estará disponible en:

```
http://localhost:3000
```

## Verificar el contenedor

```bash
docker ps
```

## Ver los logs

```bash
docker logs backend3-container
```

## Detener el contenedor

```bash
docker stop backend3-container
```

## Eliminar el contenedor

```bash
docker rm backend3-container
```

---

# Ejecutar las pruebas desde el proyecto

Si se desea ejecutar nuevamente las pruebas:

```bash
npm install
npm test
```

---

# Evidencia de pruebas

Se adjuntan las siguientes evidencias:

- Construcción de la imagen Docker (`docker build`).
- Contenedor en ejecución (`docker ps`).
- Logs del contenedor (`docker logs backend3-container`).
- Ejecución satisfactoria de las pruebas (`npm test`).

Ejemplo de salida:

```text
PASS tests/adoptions.test.js

GET /adoptions
  ✓ Debería devolver status 200 y un array de adopciones

GET /adoptions/:id
  ✓ Debería devolver una adopción existente
  ✓ Debería devolver 404 si no existe

POST /adoptions
  ✓ Debería insertar una adopción correctamente
  ✓ Debería devolver 400 cuando faltan datos
  ✓ Debería devolver 400 cuando los datos no son enteros

Test Suites: 1 passed, 1 total
Tests:       6 passed, 6 total
```

> En la entrega también deben incluirse las capturas de pantalla o los logs correspondientes a la ejecución de `docker build`, `docker ps`, `docker logs` y `npm test`, según lo solicitado.

---

# Autor

Mauro Camerini