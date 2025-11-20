import data from './data.js';
import { add, toggle, remove, filterBy } from './funciones.js';
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function menu() {
  console.log("\n=== Gestor de Tareas ===");
  console.log("1. Agregar tarea");
  console.log("2. Listar tareas");
  console.log("3. Marcar/Desmarcar tarea");
  console.log("4. Eliminar tarea");
  console.log("5. Filtrar tareas");
  console.log("6. Salir\n");

  rl.question("Elige una opción: ", opcion => {
    switch (opcion) {
      case "1": return agregar();
      case "2": return listarConMenu(data.tasks);
      case "3": return togglear();
      case "4": return eliminar();
      case "5": return filtrar();
      case "6": return rl.close();
      default:
        console.log("Opción inválida.");
        menu();
    }
  });
}

// ----------------------------------------
// MOSTRAR LISTA SIN MENU
// ----------------------------------------
function listar(lista) {
  console.log("\n--- Lista de tareas ---");

  if (lista.length === 0) {
    console.log("No hay tareas.");
    return;
  }

  console.table(
    lista.map(t => ({
      ID: t.id,
      Título: t.titulo,
      Hecho: t.hecho ? "✔" : "✘"
    }))
  );
}

// ----------------------------------------
// MOSTRAR LISTA Y VOLVER AL MENÚ
// ----------------------------------------
function listarConMenu(lista) {
  listar(lista);
  menu();
}

// ----------------------------------------
// AGREGAR TAREA
// ----------------------------------------
function agregar() {
  rl.question("Título de la tarea: ", titulo => {
    add(titulo);
    console.log("Tarea agregada.");
    listarConMenu(data.tasks);
  });
}

// ----------------------------------------
// TOGGLE
// ----------------------------------------
function togglear() {
  if (data.tasks.length === 0) {
    console.log("No hay tareas.");
    return menu();
  }

  listar(data.tasks);
  rl.question("ID de la tarea a cambiar estado: ", id => {
    toggle(id);
    console.log("Estado cambiado.");
    listarConMenu(data.tasks);
  });
}

// ----------------------------------------
// ELIMINAR
// ----------------------------------------
function eliminar() {
  if (data.tasks.length === 0) {
    console.log("No hay tareas.");
    return menu();
  }

  listar(data.tasks);
  rl.question("ID de la tarea a eliminar: ", id => {
    remove(id);
    console.log("Tarea eliminada.");
    listarConMenu(data.tasks);
  });
}

// ----------------------------------------
// FILTRAR
// ----------------------------------------
function filtrar() {
  if (data.tasks.length === 0) {
    console.log("No hay tareas.");
    return menu();
  }

  rl.question("Filtrar (1 = completadas, 2 = no completadas): ", op => {
    let filtro = null;

    if (op === "1") filtro = true;
    else if (op === "2") filtro = false;
    else {
      console.log("Opción inválida.");
      return menu();
    }

    const filtradas = filterBy(filtro);
    listarConMenu(filtradas);
  });
}

menu();
