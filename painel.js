// const listaDeVoos = [
//     { codigo: "G3-100", destino: "São Paulo", status: "Embarque", portao: "01" },
//     { codigo: "LA-200", destino: "Rio de Janeiro", status: "Atrasado", portao: "04" },
//     { codigo: "AD-300", destino: "Campinas", status: "Confirmado", portao: "02" }
// ];

// const tela = document.getElementById("telaDoAeroporto");

// function atualizarPainel() {
//     tela.innerHTML = "";
//     listaDeVoos.forEach(voo => {
//         const card = document.createElement("div");
//         card.classList.add("card-voo");
//         card.innerHTML = `
//             <h3>${voo.codigo}</h3>
//             <p>Destino: ${voo.destino}</p>
//             <p>Status: ${voo.status}</p>
//             <p>Portão: ${voo.portao}</p>`;
//         tela.appendChild(card);
//     });
// }

// atualizarPainel();
// const formulario = document.getElementById("formDespacho");
// const campoCodigo = document.getElementById("inputCodigo");
// const campoDestino = document.getElementById("inputDestino");

// formulario.addEventListener("submit", function(evento) {

//     evento.preventDefault();
//     let codigoDigitado = campoCodigo.value;
//     let destinoDigitado = campoDestino.value;
//     let novoVoo = {
//         codigo: codigoDigitado,
//         destino: destinoDigitado,
//         status: "Embarque",
//         portao: "TBA"
//     };

//     listaDeVoos.push(novoVoo);
//     atualizarPainel();
//     campoCodigo.value = "";
//     campoDestino.value = "";
// });

// ========================================================
// DESAFIO 1: O BOOT DO SISTEMA (Carregando a Caixa-Preta)
// ========================================================
// Em vez de começar com um Array vazio ou chumbado, vamos olhar o LocalStorage.
// PESQUISE NO GOOGLE: "JavaScript localStorage getItem MDN"
// PESQUISE NO GOOGLE: "JavaScript JSON parse W3Schools"

// ========================================================
// DESAFIO 1: O BOOT DO SISTEMA (Carregando a Caixa-Preta)
// ========================================================
// Em vez de começar com um Array vazio ou chumbado, vamos olhar o LocalStorage.
// PESQUISE NO GOOGLE: "JavaScript localStorage getItem MDN"
// PESQUISE NO GOOGLE: "JavaScript JSON parse W3Schools"

let listaDeVoos = [];

let voosSalvos = localStorage.getItem("diario_de_voos");

if (voosSalvos !== null) {
    listaDeVoos = JSON.parse(voosSalvos);
} else {
    listaDeVoos = [];
}

const formulario = document.getElementById("formDespacho");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    let codigoDigitado = document.getElementById("inputCodigo").value;
    let destinoDigitado = document.getElementById("inputDestino").value;

    let novoVoo = {
        codigo: codigoDigitado,
        destino: destinoDigitado,
        status: "Embarque"
    };

    listaDeVoos.push(novoVoo);

    localStorage.setItem("diario_de_voos", JSON.stringify(listaDeVoos));

    atualizarPainel();

    document.getElementById("inputCodigo").value = "";
    document.getElementById("inputDestino").value = "";
});

function atualizarPainel() {
    let painel = document.getElementById("painelVoos");

    if (!painel) return;

    painel.innerHTML = "";

    listaDeVoos.forEach((voo, index) => {
        let item = document.createElement("div");

        item.innerHTML = `
            <strong>${voo.codigo}</strong> → ${voo.destino} 
            | Status: ${voo.status}
        `;

        painel.appendChild(item);
    });
}

