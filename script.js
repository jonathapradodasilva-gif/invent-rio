function enviar(){
    //selecionar as constantes
    const it = window.document.getElementById('item')
    const un = window.document.getElementById('unidade')
    const qt = window.document.getElementById('quantidade')

    //erro de preenchimento
    if (it.value.length == 0 || un.value.length == 0 || qt.value.length == 0){
        window.alert('ERRO, preencha todos os campos')
    }
    

    var tol 

    //criar novas linhas
    const tab = window.document.querySelector('#tabela table tbody')
    const novaLi = tab.insertRow()

    //selecionando data
    const data = new Date()
    const dat = data.toLocaleDateString('pt-BR')


    const celIt = novaLi.insertCell(0)
    const celUn = novaLi.insertCell(1)
    const celQt = novaLi.insertCell(2)
    const celDat = novaLi.insertCell(3)

    celIt.textContent = it.value
    celUn.textContent = un.value
    celQt.textContent = qt.value
    celDat.textContent = dat


    it.value = ""
    un.value = ""
    qt.value = ""

    ordenarTabela()
}

//função de ordenar 
function ordenarTabela() {
    const tbody = window.document.querySelector('#tabela table tbody');
    const linhas = Array.from(tbody.rows);

    linhas.sort((a, b) => {
        const A = a.cells[0].textContent.toLowerCase();
        const B = b.cells[0].textContent.toLowerCase();
        return A.localeCompare(B);
    });

    
    linhas.forEach(linha => tbody.appendChild(linha));
}