
const test = require('node:test');
const assert = require('node:assert/strict');

const { app, obtenerMensaje } = require('./app');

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

// Aquí compruebo que la ruta del saludo responda correctamente.
test('La ruta /api/saludo debe responder con estado 200', async () => {
    const servidor = app.listen(0);

    await new Promise(resolve => servidor.once('listening', resolve));

    const direccion = `http://127.0.0.1:${servidor.address().port}`;

    const respuesta = await fetch(`${direccion}/api/saludo`);

    assert.equal(respuesta.status, 200);

    await new Promise(resolve => servidor.close(resolve));
});

// Aquí compruebo que la ruta devuelva todos los datos del saludo.
test('La ruta /api/saludo debe devolver los datos correctos', async () => {
    const servidor = app.listen(0);

    await new Promise(resolve => servidor.once('listening', resolve));

    const direccion = `http://127.0.0.1:${servidor.address().port}`;

    const respuesta = await fetch(`${direccion}/api/saludo`);
    const datos = await respuesta.json();

    assert.equal(datos.mensaje, '¡Hola mundo de parte de Siclary!');
    assert.equal(datos.nombre, 'Siclary Noemí Pérez Ramírez');
    assert.equal(datos.matricula, '2025-1066');
    assert.equal(datos.proyecto, 'Proyecto Final DevOps CI/CD');

    await new Promise(resolve => servidor.close(resolve));
});
