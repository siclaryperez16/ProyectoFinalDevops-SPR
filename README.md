
# Proyecto Final DevOps CI/CD

## Hola mundo de parte de Siclary

Este proyecto consiste en una aplicación web desarrollada con Node.js y Express, utilizando Docker para su contenedorización y GitHub Actions para automatizar su integración y despliegue continuo.

## Datos de la estudiante

- Nombre: Siclary Noemí Pérez Ramírez
- Matrícula: 2025-1066
- Proyecto: Proyecto Final DevOps CI/CD

## Tecnologías utilizadas

- Node.js
- Express
- HTML
- CSS
- JavaScript
- Node.js Test Runner
- Docker
- Docker Hub
- GitHub Actions
- Render

## Instalación

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Entrar a la carpeta:

```bash
cd Proyecto-Final-DevOps
```

Instalar las dependencias:

```bash
npm install
```

## Ejecutar la aplicación

```bash
npm start
```

Abrir en el navegador:

http://localhost:3000

## Ejecutar las pruebas

```bash
npm test
```

## Construir la imagen Docker

```bash
docker build -t hola-mundo-devops .
```

## Ejecutar el contenedor

```bash
docker run -p 3000:3000 hola-mundo-devops
```

## Imagen en Docker Hub

https://hub.docker.com/r/siclaryperez16/hola-mundo-devops

## Integración y despliegue continuo

GitHub Actions ejecuta automáticamente las siguientes actividades al realizar un push a main:

1. Instala las dependencias.
2. Ejecuta las pruebas unitarias.
3. Construye la imagen Docker.
4. Publica la imagen en Docker Hub.
5. Solicita el despliegue de la aplicación en Render.