import validarNumero from "./utilidades.js";

const btnValidar = document.getElementById("btnValidar");

btnValidar.addEventListener("click",
    function(){
        let valor = document.getElementById("txtValor").value;
        if (valor!="") {
            const consulta = validarNumero(valor);
            if (consulta) {
                swal.fire("Validador",`El numero ${valor} se encuentra dentro del rango 10 ~ 50`,"success");
            } else {
                swal.fire("Validador",`El numero ${valor} no se encuentra dentro del rango 10 ~ 50`,"error");
            }           
        } else {
            swal.fire("Error en consulta","Ingrese un valor numerico en la casilla valor","warning");
        }
        document.getElementById("txtValor").value="";
    }
)