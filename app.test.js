
const test = require('node:test');
const assert = require('node:assert/strict');

const { obtenerMensaje } = require('./app');

// Aquí compruebo que se genere correctamente el saludo.
test('Debe devolver el saludo de Siclary', () => {
    const resultado = obtenerMensaje();

    assert.equal(
        resultado.mensaje,
        '¡Hola mundo de parte de Siclary!'
    );

    assert.equal(
        resultado.nombre,
        'Siclary Noemí Pérez Ramírez'
    );

    assert.equal(resultado.matricula, '2025-1066');

    assert.equal(
        resultado.proyecto,
        'Proyecto Final DevOps CI/CD'
    );
});
