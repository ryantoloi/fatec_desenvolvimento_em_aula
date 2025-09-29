$("#calcular").click(function(){
    var valor1 = parseFloat($("#txtvalor1").val());
    var valor2 = parseFloat($("#txtvalor1").val());
    
    if(isNaN(valor1) || isNaN(valor2)) {
        alert("por favor, insira valores válidos");
        return;
    }

    var resultado = parseFloat(valor1 + valor2);

    $("#txtresultado").text("valor final é:" + resultado).css({'font-weight' : 'bold', 'font-size':'18pt', 'color':'#ffffff'});

});