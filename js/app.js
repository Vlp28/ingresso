function comprar() {
    let tipo = document.getElementById('tipo-ingresso');
    let qtd = parseInt(document.getElementById('qtd').value);

    if (tipo.value == 'pista') {
        ComprarPista(qtd);
    } else if (tipo.value == 'superior') {
        ComprarSuperior(qtd);
    } else if (tipo.value == 'camarote') {
        ComprarCamarote(qtd);
    } else {
        ComprarInferior(qtd);
    }
}

function ComprarPista(qtd) {
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);
    if (qtd > qtdPista) {
        alert('Não há ingressos suficientes para a quantidade solicitada');
    } else {
        qtdPista = qtdPista - qtd;
        document.getElementById('qtd-pista').textContent = qtdPista;
        alert('Sua compra foi realizada com sucesso');
    }

}


function ComprarSuperior(qtd) {
    let qtdSuperior = parseInt(document.getElementById('qtd-superior').textContent);
    if (qtd > qtdSuperior) {
        alert('Não há ingressos suficientes para a quantidade superior solicitada');
    } else {
        qtdSuperior = qtdSuperior - qtd;
        document.getElementById('qtd-superior').textContent = qtdSuperior;
        alert('Sua compra foi realizada com sucesso');
    }
}


function ComprarInferior(qtd) {
    let qtdInferior = parseInt(document.getElementById('qtd-inferior').textContent);
    if (qtd > qtdInferior) {
        alert('Não há ingressos suficientes para a quantidade inferior solicitada');
    } else {
        qtdInferior = qtdInferior - qtd;
        document.getElementById('qtd-inferior').textContent = qtdInferior;
        alert('Sua compra foi realizada com sucesso');
    }
}


function ComprarCamarote(qtd) {
    let qtdCamarote = parseInt(document.getElementById('qtd-camarote').textContent);
    if (qtd > qtdCamarote) {
        alert('Não há ingressos suficientes para a quantidade camarote solicitada');
    } else {
        qtdCamarote = qtdCamarote - qtd;
        document.getElementById('qtd-camarote').textContent = qtdCamarote;
        alert('Sua compra foi realizada com sucesso');
    }
}




