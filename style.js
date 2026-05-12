function enviar() {
     nome = document.getElementById("nome").value;
     idade = document.getElementById("idade").value;
     curso = document.getElementById("curso").value;
     dados = {
        nome: nome,
        idade: idade,
        curso: curso
    };

    fetch("https://script.google.com/macros/s/AKfycbxnac_e4VR_EPeR5aqcxnv0RpFAttbyo-Tb3LM1hAtL-QRueCDnGmbXcV0YnlwXLvF53Q/exec", {
        method: "POST",
        body: JSON.stringify(dados)
    })
    .then(response => response.json())
    .then(resposta => {
        alert("Dados enviados com sucesso!");
        console.log(resposta);
    });
}