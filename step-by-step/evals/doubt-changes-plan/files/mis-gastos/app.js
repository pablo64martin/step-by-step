var gastos = [];

function anadir() {
  var concepto = document.getElementById('concepto').value;
  var cantidad = document.getElementById('cantidad').value;
  var categoria = document.getElementById('categoria').value;
  gastos.push({ concepto: concepto, cantidad: cantidad, categoria: categoria });
  pintar();
  document.getElementById('concepto').value = '';
  document.getElementById('cantidad').value = '';
}

function borrar(i) {
  gastos.splice(i, 1);
  pintar();
}

function pintar() {
  var html = '';
  var total = 0;
  for (var i = 0; i < gastos.length; i++) {
    html += '<div class="gasto">' + gastos[i].concepto + ' - ' + gastos[i].cantidad +
      ' € (' + gastos[i].categoria + ') <span class="x" onclick="borrar(' + i + ')">x</span></div>';
    total = total + gastos[i].cantidad;
  }
  document.getElementById('lista').innerHTML = html;
  document.getElementById('total').innerHTML = total;
}
