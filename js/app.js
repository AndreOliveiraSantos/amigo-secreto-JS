let amigos = [];
reiniciar();

function adicionar() {
    let nome = document.getElementById('nome-amigo');
    if (nome.value == '') {
        alert('Por favor, informe o nome do amigo.');
        return;
    }
    
    let nomeFormatado = capitalizar(nome.value);

    // Verifica se o nome exite na lista, ignorando maiúsculas e minúsculas
    let jaExiste = amigos.some(amigo => capitalizar(amigo) === nomeFormatado);

    if (jaExiste) {
        alert('Esse amigo já está na lista.');
        return;
    }

    amigos.push(nomeFormatado);
    nome.value = '';

    atualizarLista();
    atualizarSorteio();
}

// Padroniza a primeira letra do nome para maiúscula e o restante para minúscula
function capitalizar(nome) {
    return nome.trim().charAt(0).toUpperCase() + nome.slice(1).toLowerCase();
}

function sortear() {
    if (amigos.length < 2) {
        alert('É necessário pelo menos dois amigos para realizar o sorteio.');
        return;
    }

    // limpa o sorteio anterior
    atualizarSorteio();
    embaralha(amigos);
    let sorteio = document.getElementById('lista-sorteio');

    for (let i = 0; i < amigos.length; i++){
        if (i == amigos.length - 1) {
            sorteio.innerHTML = sorteio.innerHTML + amigos[i] + '-->' + amigos[0] + '<br>';        
        } else {
            sorteio.innerHTML = sorteio.innerHTML + amigos[i] + '-->' + amigos[i + 1] + '<br>';
        }               
    }
}

function excluirAmigo(index) {
    amigos.splice(index, 1);
    atualizarLista();
    atualizarSorteio();
}

// Embralha o array passado como parâmetro
// Tirado do artigo: http://cangaceirojavascript.com.br/como-embaralhar-arrays-algoritmo-fisher-yates/
function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function atualizarSorteio() {
    let sorteio = document.getElementById('lista-sorteio');
    sorteio.innerHTML = '';
}


function atualizarLista() {
    let listaDeAmigos = document.getElementById('lista-amigos');
    listaDeAmigos.innerHTML = '';


    for (let i = 0; i < amigos.length; i++) {
        // Cria um elemento de parágrafo para cada amigo
        let paragrafo = document.createElement('p');

        // Cria um span para o nome do amigo
        let nomeSpan = document.createElement('span');
        nomeSpan.textContent = amigos[i];

        // Cria o botão de exclusão
        let botaoExcluir = document.createElement('button');
        botaoExcluir.textContent = '❌';
        botaoExcluir.style.marginLeft = '10px';
        botaoExcluir.onclick = function() {
            excluirAmigo(i);
        };

        // Junta tudo no parágrafo
        paragrafo.appendChild(nomeSpan);
        paragrafo.appendChild(botaoExcluir);

        // Adiciona o parágrafo à lista
        listaDeAmigos.appendChild(paragrafo);
    }
}

function reiniciar() {
    amigos = [];
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}