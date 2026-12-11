
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Aquí configuro los archivos públicos de mi aplicación.
app.use(express.static(path.join(__dirname, 'public')));

// Aquí preparo el mensaje que mostrará mi aplicación.
function obtenerMensaje() {
    return {
        mensaje: '¡Hola mundo de parte de Siclary!',
        nombre: 'Siclary Noemí Pérez Ramírez',
        matricula: '2025-1066',
        proyecto: 'Proyecto Final DevOps CI/CD'
    };
}

// Aquí creo la ruta que devuelve el saludo.
app.get('/api/saludo', (req, res) => {
    res.json(obtenerMensaje());
});

// Aquí inicio el servidor.
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Servidor funcionando en http://localhost:${PORT}`);
    });
}

// Aquí exporto la aplicación y la función para realizar las pruebas.
module.exports = { app, obtenerMensaje };
