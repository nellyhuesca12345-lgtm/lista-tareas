// Agregar tarea
function agregarTarea() {
const input = document.getElementById('nuevaTarea');
const texto = input.value.trim();
if (!texto) return;


const li = document.createElement('li');
li.textContent = texto;


// marcar como completada al dar clic
li.addEventListener('click', () => {
li.classList.toggle('completada');
});


document.getElementById('lista').appendChild(li);
input.value = '';
}


// Asociar botón
document.getElementById('btnAgregar').addEventListener('click', agregarTarea);
// Permitir Enter en el input
document.getElementById('nuevaTarea').addEventListener('keydown', (e) => {
if (e.key === 'Enter') agregarTarea();
});