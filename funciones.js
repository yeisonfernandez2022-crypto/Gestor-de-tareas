import data from './data.js';

export function add(titulo) {
    data.tasks.push({
        id: data.nextId,
        titulo,
        hecho: false
    });

    data.nextId++; // ← ahora SÍ se puede modificar

    return data.tasks;
}

export function toggle(id) {
    id = Number(id);
    const tarea = data.tasks.find(t => t.id === id);
    if (tarea) tarea.hecho = !tarea.hecho;
    return data.tasks;
}

export function remove(id) {
    id = Number(id);
    const i = data.tasks.findIndex(t => t.id === id);
    if (i !== -1) data.tasks.splice(i, 1);
    return data.tasks;
}

export function filterBy(estado) {
    return data.tasks.filter(t => t.hecho === estado);
}
