//isso manipula o DOM
const btn = document.getElementById("meuBotao");

btn.addEventListener("click", function(){

    Swal.fire({
        title: "Calculo realizado com sucesso!",
        icon: "warning",
        confirmButtonText: "Ok",

        })
});