function converter(){
    let opcao,valor,total;

    opcao=parseInt(document.getElementById("txtopcao").value);
    valor=parseFloat(document.getElementById("txtvalor").value);

    switch(opcao){
        case 1:
            total=valor/5.19;
        resultado.innerHTML="US$ "+total.toFixed(2);
        break;
        case 2:
            total=valor/5.90;
            resultado.innerHTML="€ "+total.toFixed(2);
            break;
            default:
                alert("Opção inválida");
    }
}