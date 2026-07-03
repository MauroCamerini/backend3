# Backend3 - API de Adopciones

Entrega final para el curso programación backend3 de coderhouse

---

# Repositorio

Repositorio del proyecto (incluye código fuente, tests y Dockerfile):

https://github.com/MauroCamerini/backend3

---

# Imagen Docker

Imagen publicada en Docker Hub:

https://hub.docker.com/repository/docker/maurocamerini/backend3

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
git clone hhttps://github.com/MauroCamerini/backend3.git
cd backend3
npm install
```

---

# Scripts disponibles

| Script | Descripción |
|---------|-------------|
| `npm start` | Inicia la aplicación en modo producción. |
| `npm run dev` | Inicia la aplicación con Nodemon para desarrollo. |
| `npm test` | Ejecuta todas las pruebas automatizadas con Jest. |
| `npm run test:coverage` | Ejecuta las pruebas y genera el reporte de cobertura. |

---

# Ejecutar la aplicación

Modo producción:

```bash
npm start
```

Modo desarrollo:

```bash
npm run dev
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

# Generar reporte de cobertura

```bash
npm run test:coverage
```

---

# Ejecutar con Docker

## Descargar la imagen

```bash
docker pull maurocamerini/backend3:latest
```

## Ejecutar el contenedor

```bash
docker run -d -p 3000:3000 --name backend3-container maurocamerini/backend3:latest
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
## Pruebas de seguridad

```bash
docker scout quickview maurocamerini/backend3:latest
docker scout cves maurocamerini/backend3:latest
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
```bash
docker build -t backend3 .
[+] Building 18.4s (10/10) FINISHED                                                                                       docker:desktop-linux
 => [internal] load build definition from Dockerfile                                                                                      0.1s
 => => transferring dockerfile: 184B                                                                                                      0.0s
 => [internal] load metadata for docker.io/library/node:22-alpine                                                                         2.4s
 => [internal] load .dockerignore                                                                                                         0.1s
 => => transferring context: 68B                                                                                                          0.0s
 => [1/5] FROM docker.io/library/node:22-alpine@sha256:16e22a550f3863206a3f701448c45f7912c6896a62de43add43bb9c86130c3e2                   5.8s
 => => resolve docker.io/library/node:22-alpine@sha256:16e22a550f3863206a3f701448c45f7912c6896a62de43add43bb9c86130c3e2                   0.1s
 => => sha256:d10ff586f6bdbdd6000a70a914e56bf05bedc78de3311d08a953643982d84e23 446B / 446B                                                0.2s
 => => sha256:1d4d101ceaad39fb56dcac0bb6cc291e6cdec3b711786f0c82b050b5b5b85690 1.26MB / 1.26MB                                            0.5s
 => => sha256:3f4c164634d251a8b256151a9e1c1d3e5c5b21f1974f00a213875e66e3fa0801 52.31MB / 52.31MB                                          2.9s
 => => sha256:55afa1ecc21d2bb5e5045f32dafee56272ffd89860bac26f6c32123439af26a4 3.85MB / 3.85MB                                            0.9s
 => => extracting sha256:55afa1ecc21d2bb5e5045f32dafee56272ffd89860bac26f6c32123439af26a4                                                 0.3s
 => => extracting sha256:3f4c164634d251a8b256151a9e1c1d3e5c5b21f1974f00a213875e66e3fa0801                                                 2.5s
 => => extracting sha256:1d4d101ceaad39fb56dcac0bb6cc291e6cdec3b711786f0c82b050b5b5b85690                                                 0.1s
 => => extracting sha256:d10ff586f6bdbdd6000a70a914e56bf05bedc78de3311d08a953643982d84e23                                                 0.0s
 => [internal] load build context                                                                                                         0.2s
 => => transferring context: 230.51kB                                                                                                     0.1s
 => [2/5] WORKDIR /app                                                                                                                    0.3s
 => [3/5] COPY package*.json ./                                                                                                           0.1s
 => [4/5] RUN npm ci --omit=dev                                                                                                           6.2s
 => [5/5] COPY . .                                                                                                                        0.1s
 => exporting to image                                                                                                                    3.0s
 => => exporting layers                                                                                                                   1.6s
 => => exporting manifest sha256:6c36e9eb9ae4a09d2f8f2abc5fd944cbe669cd4707f65c6e637ab712f307588f                                         0.0s
 => => exporting config sha256:29b464404bb3bc6f58511c73ca9a92622110c72ec148a816ce6ececafddf2b83                                           0.0s
 => => exporting attestation manifest sha256:1fbcb93482b43ad9e016e14136501811666a943323ea8a67ab967cb4a799f098                             0.1s
 => => exporting manifest list sha256:46f9cb879904c46b8ad540284d7fe20c10794cc2f4a1b023a25700c509053df4                                    0.0s
 => => naming to docker.io/library/backend3:latest                                                                                        0.0s
 => => unpacking to docker.io/library/backend3:latest                                                                                     1.1s
```
- Contenedor en ejecución (`docker ps`).
```bash
docker ps
CONTAINER ID   IMAGE      COMMAND                  CREATED          STATUS          PORTS                                         NAMES
63edb64bb006   backend3   "docker-entrypoint.s…"   18 seconds ago   Up 18 seconds   0.0.0.0:3000->3000/tcp, [::]:3000->3000/tcp   backend3-container
```
- Logs del contenedor (`docker logs backend3-container`).}
```bash
docker logs backend3-container                            

> backend3@1.0.0 start
> node src/index.js

Server running :)
```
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
---

# Autor

Mauro Camerini