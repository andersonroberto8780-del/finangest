let transacoes = [
    { descricao: "Venda de produtos", tipo: "receita", valor: 500 },
    { descricao: "Compra de mercadorias", tipo: "despesa", valor: 200 },
    { descricao: "Venda no Pix", tipo: "receita", valor: 350 },
    { descricao: "Energia elétrica", tipo: "despesa", valor: 100 },
    { descricao: "Venda em dinheiro", tipo: "receita", valor: 150 },
];

let totalReceita = 0;
let totalDespesa = 0;
let saldoFinal = 0;
let situacaoFinanceira = "";

console.log("===== FINANGEST =====");
for (let i = 0; i < transacoes.length; i++) {
  let transacao = transacoes[i];
  if (transacao.tipo === "receita") {
    console.log(
      `[ENTRADA]: ${transacao.descricao} - ${transacao.tipo} - ${"R$ " + transacao.valor}`,
    );
    totalReceita += transacao.valor;
  } else if (transacao.tipo === "despesa") {
    console.log(
      `[SAÍDA]: ${transacao.descricao} - ${transacao.tipo} - ${"R$ " + transacao.valor}`,
    );
    totalDespesa += transacao.valor;
  } else {
    console.log(`[ERRO]: Tipo de movimentação inválido`);
  }
}

saldoFinal = totalReceita - totalDespesa;
if (saldoFinal > 0) {
  situacaoFinanceira = "Saldo positivo";
} else if (saldoFinal < 0) {
  situacaoFinanceira = "Saldo negativo";
} else if (saldoFinal === 0) {
  situacaoFinanceira = "Saldo zerado";
}
console.log("===== RESUMO FINANCEIRO =====");
console.log(`Total de receitas: R$ ${totalReceita}`);
console.log(`Total de despesas: R$ ${totalDespesa}`);
console.log(`Saldo final: R$ ${saldoFinal}`);
console.log(`Situação financeira: ${situacaoFinanceira}`);