// ==============================
// VARIABLES Y ARRAYS
// ==============================
let saldo = 10000; // saldo inicial
const usuario = "Andres";
const operaciones = []; // guardará las operaciones realizadas

// ==============================
// FUNCIONES
// ==============================

// 1. Mostrar menú principal
function mostrarMenu() {
    let opcion;
    do {
        opcion = prompt(
            "Bienvenido " + usuario + "\n" +
            "Seleccione una opción:\n" +
            "1 - Consultar saldo\n" +
            "2 - Depositar dinero\n" +
            "3 - Retirar dinero\n" +
            "4 - Ver historial de operaciones\n" +
            "0 - Salir"
        );

        switch(opcion) {
            case "1":
                consultarSaldo();
                break;
            case "2":
                depositar();
                break;
            case "3":
                retirar();
                break;
            case "4":
                mostrarHistorial();
                break;
            case "0":
                alert("Gracias por usar el cajero. ¡Hasta pronto!");
                break;
            default:
                alert("Opción inválida, intente de nuevo.");
        }

    } while(opcion !== "0");
}

// 2. Consultar saldo
function consultarSaldo() {
    alert("Tu saldo actual es: $" + saldo);
    console.log("Saldo consultado: $" + saldo);
    operaciones.push("Consulta de saldo: $" + saldo);
}

// 3. Depositar dinero
function depositar() {
    let monto = parseFloat(prompt("Ingrese el monto a depositar:"));
    if(isNaN(monto) || monto <= 0) {
        alert("Monto inválido.");
    } else {
        saldo += monto;
        alert("Depósito exitoso. Nuevo saldo: $" + saldo);
        console.log("Depósito: $" + monto);
        operaciones.push("Depósito de $" + monto);
    }
}

// 4. Retirar dinero
function retirar() {
    let monto = parseFloat(prompt("Ingrese el monto a retirar:"));
    if(isNaN(monto) || monto <= 0) {
        alert("Monto inválido.");
    } else if(monto > saldo) {
        alert("Fondos insuficientes.");
    } else {
        saldo -= monto;
        alert("Retiro exitoso. Nuevo saldo: $" + saldo);
        console.log("Retiro: $" + monto);
        operaciones.push("Retiro de $" + monto);
    }
}

// 5. Mostrar historial
function mostrarHistorial() {
    if(operaciones.length === 0) {
        alert("No hay operaciones registradas.");
    } else {
        let historial = "Historial de operaciones:\n";
        for(let i = 0; i < operaciones.length; i++) {
            historial += (i+1) + ". " + operaciones[i] + "\n";
        }
        alert(historial);
        console.log("Historial mostrado");
    }
}

// ==============================
// EJECUCIÓN DEL SIMULADOR
// ==============================
mostrarMenu();
