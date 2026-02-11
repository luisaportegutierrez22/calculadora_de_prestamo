function calcularPrestamo() {

    let monto = parseFloat(document.getElementById("monto").value);
    let interes = parseFloat(document.getElementById("interes").value);
    let meses = parseInt(document.getElementById("meses").value);

    if (isNaN(monto) || isNaN(interes) || isNaN(meses)) {
        return;
    }

    let tasaMensual = (interes / 100) / 12;

    let cuota = (monto * tasaMensual) /
                (1 - Math.pow(1 + tasaMensual, -meses));

    let totalPagado = cuota * meses;
    let interesesTotales = totalPagado - monto;

    let alerta = document.getElementById("alertaResultado");

    alerta.innerHTML =
        "<strong>Cuota mensual estimada:</strong> RD$ " + cuota.toFixed(2) +
        "<br><strong>Total de intereses pagados:</strong> RD$ " + interesesTotales.toFixed(2);

    alerta.classList.remove("d-none");
}
