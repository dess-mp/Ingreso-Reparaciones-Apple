// --- VARIABLE GLOBAL ---
// Acá guardamos la reparación que vamos a crear. 
// Al principio no hay nada, por eso es null.
let reparacion = null;

// --- CREAR REPARACIÓN ---
// Esta función permite ingresar todos los datos de una reparación.
// Primero chequeamos que no haya una reparación ya guardada, porque solo permitimos una.
function crearReparacion() {
    if (reparacion !== null) {
        alert("⚠️ Ya existe una reparación registrada. No se puede crear otra.");
        return; 
        // Si ya hay una reparación, salimos de la función sin hacer nada más, esto nos devuelve al menú.
    }

    // Pedimos el nombre del cliente y nos aseguramos que no quede vacío
    let nombre = prompt("Ingrese el nombre del cliente:");
    while (!nombre) {
        nombre = prompt("⚠️ Nombre no válido. Ingrese nuevamente:");
    }

    // Ahora pedimos el DNI y lo validamos como número positivo y que no quede vacío
    let dni = parseInt(prompt("Ingrese el DNI del cliente:"));
    while (dni !== dni || dni <= 0) {
        dni = parseInt(prompt("⚠️ El DNI debe ser un número válido. Ingrese nuevamente:"));
    }

    // Pedimos el tipo de equipo, y validamos que no quede vacío y que sea uno de los permitidos para evitar errores de tipeo, únicamente esos 4 con mayúscula inicial
    let equipo = prompt("Ingrese el equipo (MacBook, iPhone, iPad, Apple Watch):");
    const equiposDisponibles = ["MacBook", "iPhone", "iPad", "Apple Watch"];
    while (!equipo || !equiposDisponibles.includes(equipo)) {
        equipo = prompt("⚠️ Equipo no válido. Ingrese uno correcto (MacBook, iPhone, iPad, Apple Watch):");
    }

    // Pedimos que describa el problema del equipo y validamos que no quede vacío
    let problema = prompt("Describa el problema:");
    while (!problema) {
        problema = prompt("⚠️ Debe describir el problema:");
    }

    // Pedimos el costo estimado y verificamos que sea un número positivo
    let costo = parseInt(prompt("Ingrese el costo estimado:"));
    while (costo !== costo || costo <= 0) {
        costo = parseInt(prompt("⚠️ El costo debe ser un número válido mayor a 0. Intente de nuevo:"));
    }

    // Pedimos el tiempo estimado de reparación en días, y validamos que sea un número positivo y que no quede vacío
    let tiempo = parseInt(prompt("Ingrese el tiempo estimado (días):"));
    while (tiempo !== tiempo || tiempo <= 0) {
        tiempo = parseInt(prompt("⚠️ El tiempo debe ser un número válido mayor a 0. Intente de nuevo:"));
    }

    // Guardamos todos los datos en un array de reparacion único
    reparacion = [nombre, dni, equipo, problema, costo, tiempo];

    alert("✅ Reparación creada exitosamente.");
}

// --- MODIFICAR REPARACIÓN ---
// Permite cambiar los datos de la reparación ya registrada.
function modificarReparacion() {
    if (reparacion === null) {
        alert("⚠️ No hay ninguna reparación registrada.");
        return;
        // Si ya hay una reparación, salimos de la función sin hacer nada más, esto nos devuelve al menú.
    }

    // Mostramos los datos actuales para que el usuario sepa qué está cambiando.
    alert("Reparación actual:\nCliente: " + reparacion[0] +
          "\nDNI: " + reparacion[1] +
          "\nEquipo: " + reparacion[2] +
          "\nProblema: " + reparacion[3] +
          "\nCosto: $" + reparacion[4] +
          "\nTiempo: " + reparacion[5] + " días");

    // Preguntamos por nuevos valores, si el usuario deja vacío, no se cambia.
    // Si el usuario escribió un nuevo nombre (no dejó vacío ni canceló), entonces reemplazó el nombre en el array, pero si dejó vacío mantiene el valor anterior.
    let nuevoNombre = prompt("Nuevo nombre (dejar vacío para no cambiar):");
    if (nuevoNombre) reparacion.splice(0, 1, nuevoNombre);

    let nuevoDni = parseInt(prompt("Nuevo DNI (dejar vacío para no cambiar):"));
    if (nuevoDni === nuevoDni && nuevoDni > 0) reparacion.splice(1, 1, nuevoDni);

    let nuevoEquipo = prompt("Nuevo equipo (dejar vacío para no cambiar):");
    if (nuevoEquipo) reparacion.splice(2, 1, nuevoEquipo);

    let nuevoProblema = prompt("Nuevo problema (dejar vacío para no cambiar):");
    if (nuevoProblema) reparacion.splice(3, 1, nuevoProblema);

    let nuevoCosto = parseFloat(prompt("Nuevo costo (dejar vacío para no cambiar):"));
    if (nuevoCosto === nuevoCosto && nuevoCosto > 0) reparacion.splice(4, 1, nuevoCosto);

    let nuevoTiempo = parseInt(prompt("Nuevo tiempo (días, dejar vacío para no cambiar):"));
    if (nuevoTiempo === nuevoTiempo && nuevoTiempo > 0) reparacion.splice(5, 1, nuevoTiempo);

    alert("✅ Reparación modificada correctamente.");
}

// --- ELIMINAR REPARACIÓN ---
// Le damos al usuario la opción de borrar la reparación, pero pedimos confirmación.
function eliminarReparacion() {
    if (reparacion === null) {
        alert("⚠️ No hay ninguna reparación registrada.");
        return;
        // Si ya hay una reparación, salimos de la función sin hacer nada más, esto nos devuelve al menú.
    }

    let confirmacion = confirm("¿Seguro que desea eliminar la reparación de " + reparacion[0] + "?");
    if (confirmacion) {
        reparacion = null;
        alert("✅ Reparación eliminada.");
    }
}

// --- MOSTRAR REPARACIÓN ---
// Muestra los datos de la reparación en la consola.
function mostrarReparacion() {
    if (reparacion === null) {
        alert("⚠️ No hay ninguna reparación registrada.");
        return;
        // Si ya hay una reparación, salimos de la función sin hacer nada más, esto nos devuelve al menú.
    }

    alert("📋 Reparación:\nCliente: " + reparacion[0] +
          "\nDNI: " + reparacion[1] +
          "\nEquipo: " + reparacion[2] +
          "\nProblema: " + reparacion[3] +
          "\nCosto: $" + reparacion[4] +
          "\nTiempo: " + reparacion[5] + " días"
    );
}

// --- MENÚ PRINCIPAL ---
let opcion = "";

while (opcion !== "0") {
    // // El bucle se repite hasta que escriba "0" para salir.
    opcion = prompt(
        "📋 MENÚ DE REPARACIÓN APPLE (1 solo registro)\n" +
        "1 - Crear reparación\n" +
        "2 - Modificar reparación\n" +
        "3 - Eliminar reparación\n" +
        "4 - Mostrar reparación\n" +
        "0 - Salir\n\n" +
        "Ingrese el número de la opción deseada:"
    );

    switch(opcion) {
        case "1":
            crearReparacion();
            break;
        case "2":
            modificarReparacion();
            break;
        case "3":
            eliminarReparacion();
            break;
        case "4":
            mostrarReparacion();
            break;
        case "0":
            alert("¡Hasta luego! 👋");

            // Si ya hay una reparación, salimos de la función sin hacer nada más, esto nos devuelve al menú
            if (reparacion === null) {
                console.log("⚠️ No hay ninguna reparación registrada.");
            }

            // Al salir, mostramos la reparación en la consola una última vez.
            else {
                console.log(
                "📋 Reparación registrada:\n" +
                "Cliente: " + reparacion[0] +
                "\nDNI: " + reparacion[1] +
                "\nEquipo: " + reparacion[2] +
                "\nProblema: " + reparacion[3] +
                "\nCosto: $" + reparacion[4] +
                "\nTiempo: " + reparacion[5] + " días"
                );
            }
            break;
        default:
            alert("⚠️ Opción inválida. Intente nuevamente.");
    }
}
