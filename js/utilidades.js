export default function validarNumero(valor){
    /**
     * Funcion que valida si un valor esta dentro del rango
     *  @
     */
    if (valor<=50 & valor>=10) {
        console.log("Esta en rango");
        return true;
    } else {
        console.log("No esta en rango");
        return false;
    }
}