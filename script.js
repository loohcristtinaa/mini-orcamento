
function gerarPDF() {
  const { jsPDF } = window.jspdf;
  const cliente = document.getElementById('cliente').value;
  const descricao = document.getElementById('descricao').value;
  const valor = document.getElementById('valor').value;

  if (!cliente || !descricao || !valor) {
    alert('Preencha todos os campos!');
    return;
  }

  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text('Orçamento - Inovatech Gráfica Rápida', 20, 20);
  doc.setFontSize(12);
  doc.text('Cliente: ' + cliente, 20, 40);
  doc.text('Descrição: ' + descricao, 20, 50);
  doc.text('Valor: R$ ' + valor, 20, 60);
  doc.text('Condições: Entrada de 50% e 50% na entrega.', 20, 80);
  doc.save(`Orcamento-${cliente}.pdf`);
}
