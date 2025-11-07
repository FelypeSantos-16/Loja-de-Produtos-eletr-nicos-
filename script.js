document.addEventListener('DOMContentLoaded', function() {


    const form = document.querySelector("#compraForm");
    const tabelaCorpo = document.querySelector("#tabelaResultados tbody");
    const campoNome = document.querySelector("#nome");

    function formatarMoeda(valor) {
        return Number(valor).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
    }

    form.addEventListener('submit', function(evento) {
        
        evento.preventDefault();

        const tipoClienteSelect = document.querySelector("#TipoCliente");
        const produtoSelect = document.querySelector("#produto");
    
        const nomeCliente = campoNome.value;
        const emailCliente = document.querySelector("#email").value;
        const tipoCliente = tipoClienteSelect.value;
        const numParcelas = parseInt(document.querySelector("#parcelas").value);
        
        const precoOriginal = parseFloat(produtoSelect.value); 

        const nomeProduto = produtoSelect.options[produtoSelect.selectedIndex].text.split('—')[0].trim();

        let percentualDesconto = 0;
        if (tipoCliente === 'A') {
            percentualDesconto = 0.05;
        } else if (tipoCliente === 'B') {
            percentualDesconto = 0.15;
        } else if (tipoCliente === 'C') {
            percentualDesconto = 0.20;
        }

        const valorDesconto = precoOriginal * percentualDesconto;
        const valorFinal = precoOriginal - valorDesconto;
        const valorParcela = valorFinal / numParcelas;

        const precoOriginalFormatado = formatarMoeda(precoOriginal);
        const valorDescontoFormatado = formatarMoeda(valorDesconto);
        const valorFinalFormatado = formatarMoeda(valorFinal);
        
        const stringParcelamento = `${numParcelas}x ${formatarMoeda(valorParcela)}`;

        const novaLinha = document.createElement('tr');
        
        novaLinha.innerHTML = `
            <td>${nomeCliente}</td>
            <td>${emailCliente}</td>
            <td>${nomeProduto}</td>
            <td>Cliente ${tipoCliente}</td>
            <td>${numParcelas}</td>
            <td>${precoOriginalFormatado}</td>
            <td>${valorDescontoFormatado}</td>
            <td>${valorFinalFormatado}</td>
            <td>${stringParcelamento}</td>
        `;

        tabelaCorpo.appendChild(novaLinha);
        form.reset();
        campoNome.focus();
    });
});