let transacoes = [
  { descricao: "Venda de produtos", tipo: "receita", valor: 500 },
  { descricao: "Compra de mercadorias", tipo: "despesa", valor: 200 },
  { descricao: "Venda no Pix", tipo: "receita", valor: 350 },
  { descricao: "Energia elétrica", tipo: "despesa", valor: 100 },
  { descricao: "Venda em dinheiro", tipo: "receita", valor: 150 },
];
function calcularReceitas(transacoes) {
  let totalReceitas = 0;
  for (let i = 0; i < transacoes.length; i++) {
    if (transacoes[i].tipo === "receita") {
      totalReceitas += transacoes[i].valor;
    }
  }
  return totalReceitas;
}

function calcularDespesas(transacoes) {
  let totalDespesas = 0;
  for (let i = 0; i < transacoes.length; i++) {
    if (transacoes[i].tipo === "despesa") {
      totalDespesas += transacoes[i].valor;
    }
  }
  return totalDespesas;
}

function calcularSaldo(receitas, despesas) {
  return receitas - despesas;
}

function listarMovimentacoes(transacoes) {
  for (let i = 0; i < transacoes.length; i++) {
    let transacao = transacoes[i];
    if (transacao.tipo === "receita") {
      console.log(
        `[ENTRADA]: ${transacao.descricao} - ${transacao.tipo} - R$ ${transacao.valor}`,
      );
    } else if (transacao.tipo === "despesa") {
      console.log(
        `[SAÍDA]: ${transacao.descricao} - ${transacao.tipo} - R$ ${transacao.valor}`,
      );
    } else {
      console.log(`[ERRO]: Tipo de movimentação inválido`);
    }
  }
}

function exibirResumoFinanceiro(receitas, despesas, saldo, situacao) {
  console.log("===== RESUMO FINANCEIRO =====");
  console.log(`Total de receitas: R$ ${receitas}`);
  console.log(`Total de despesas: R$ ${despesas}`);
  console.log(`Saldo final: R$ ${saldo}`);
  console.log(`Situação financeira: ${situacao}`);
}

let totalReceita = calcularReceitas(transacoes);
let totalDespesa = calcularDespesas(transacoes);
let saldoFinal = calcularSaldo(totalReceita, totalDespesa);
let situacaoFinanceira = "";

console.log("===== FINANGEST =====");

listarMovimentacoes(transacoes);

if (saldoFinal > 0) {
  situacaoFinanceira = "Saldo positivo";
} else if (saldoFinal < 0) {
  situacaoFinanceira = "Saldo negativo";
} else if (saldoFinal === 0) {
  situacaoFinanceira = "Saldo zerado";
}
exibirResumoFinanceiro(
  totalReceita,
  totalDespesa,
  saldoFinal,
  situacaoFinanceira,
);
