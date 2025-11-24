
// Array vacío para las tareas
let listaDeTareas = [];

// Añadir tareas con while
let agregarOtraTarea = true;

while (agregarOtraTarea) {
  // Solicitar nueva tarea al usuario
  const nuevaTarea = prompt("Ingresa una nueva tarea:");

  // Verificar que la tarea no este vacia
  if (nuevaTarea !== "" && nuevaTarea !== null) {
    // Añadir la tarea al array
    listaDeTareas.push(nuevaTarea);
    console.log(`Tarea agregada: "${nuevaTarea}"`);
  } else {
    console.log("No se puede agregar una tarea vacía");
  }

  // Preguntar si desea agregar otra tarea
  agregarOtraTarea = confirm("¿Deseas agregar otra tarea?");
}

// Mostrar la lista final de tareas
console.log("\n--- Lista de Tareas Pendientes ---");

// Verificar si hay tareas en la lista
if (listaDeTareas.length === 0) {
  console.log("No hay tareas pendientes. ¡Estás libre!");
} else {
  // Iterar sobre el array y mostrar las tarea
  for (let i = 0; i < listaDeTareas.length; i++) {
    console.log(`${i + 1}. ${listaDeTareas[i]}`);
  }
}

console.log(`\nTotal de tareas: ${listaDeTareas.length}`);