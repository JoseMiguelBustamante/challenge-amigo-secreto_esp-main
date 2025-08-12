// Array para almacenar los amigos
let amigos = [];


function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();
    
    if (nombre === '') {
        alert('Por favor, ingresa un nombre.');
        return;
    }
    
    if (amigos.includes(nombre)) {
        alert('Este nombre ya existe.');
        input.value = '';
        return;
    }
    
    amigos.push(nombre);
    input.value = '';
    mostrarAmigos();
}

function mostrarAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    
    amigos.forEach(amigo => {
        const li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    
    if (amigos.length === 0) {
        alert('Agrega amigos para sortear.');
        return;
    }
    
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indiceAleatorio];
    
    resultado.innerHTML = `<li>El amigo secreto es: ${amigoSorteado}</li>`;
}

document.getElementById('amigo').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        agregarAmigo();
    }
});