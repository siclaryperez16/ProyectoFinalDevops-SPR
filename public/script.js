
// Aquí obtengo los elementos que necesito de la página.
const botonSaludo = document.getElementById('botonSaludo');
const resultado = document.getElementById('resultado');

// Aquí escucho cuando se presiona el botón.
botonSaludo.addEventListener('click', async () => {
    const textoOriginal = botonSaludo.innerHTML;

    botonSaludo.disabled = true;
    botonSaludo.innerHTML = 'Preparando tu saludo...';

    try {
        // Aquí solicito los datos al servidor.
        const respuesta = await fetch('/api/saludo');

        if (!respuesta.ok) {
            throw new Error('No se pudo obtener el saludo.');
        }

        const datos = await respuesta.json();

        // Aquí muestro el mensaje recibido.
        resultado.textContent = `${datos.mensaje} ♡`;

        botonSaludo.innerHTML = '¡Saludo enviado! ♡';

    } catch (error) {
        resultado.textContent = 'Ocurrió un error al obtener el saludo.';
        botonSaludo.innerHTML = textoOriginal;

    } finally {
        botonSaludo.disabled = false;
    }
});