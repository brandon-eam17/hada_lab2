// Elementos de DOM
const clickBtn = document.getElementById('clickBtn');
const dblclickBtn = document.getElementById('dblclickBtn');
const hoverBox = document.getElementById('hoverBox');
const myForm = document.getElementById('myForm');
const nameInput = document.getElementById('nameInput');
const keyInput = document.getElementById('keyInput');
const output = document.getElementById('output');

// Evento Click
clickBtn.addEventListener('click', () => {
    output.textContent = '¡Boton clickeado!';
});

// Evento Doble Click
dblclickBtn.addEventListener('dblclick', () => {
    output.textContent = '¡Boton doble clickeado!';
});

// Evento Hover
hoverBox.addEventListener('mouseenter', () => {
    hoverBox.style.backgroundColor = 'lightgreen';
    hoverBox.textContent = '¡Hola!';
});
hoverBox.addEventListener('mouseleave', () => {
    hoverBox.style.backgroundColor = 'lightblue';
    hoverBox.textContent = 'Pasa el mouse por aquí';
});

// Evento Submit de Formulario
myForm.addEventListener('submit', (e) => {
    e.preventDefault();//Evita recargar la página
    output.textContent = `Hola, ${nameInput.value}! Formulario enviado.`;
    nameInput.value = '';
});

//Evento Input (en tiempo real)
nameInput.addEventListener('input', () => {
    output.textContent = `Escribiendo: ${nameInput.value}`; 
});

//Evento Input (en tiempo real)
keyInput.addEventListener('keydown', (e) => {
    output.textContent = `Presiona la tecla:' ${e.key}`; 
});
