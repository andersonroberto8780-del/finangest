
# FinanGest

## Sobre o projeto

O FinanGest é um sistema de gestão financeira voltado para pequenos empreendedores, desenvolvido com o objetivo de facilitar o controle de receitas, despesas e saldo financeiro.

## Problema que o projeto pretende resolver

Pequenos empreendedores podem enfrentar dificuldades para organizar suas movimentações financeiras e acompanhar os resultados de seus negócios.

O FinanGest busca facilitar esse processo, oferecendo uma ferramenta para registrar, organizar e acompanhar as movimentações financeiras de maneira simples e eficiente.

## Público-alvo

- Microempreendedores individuais (MEIs);
- Vendedores autônomos;
- Pequenos comerciantes;
- Pessoas que estão começando um negócio.

## Funcionalidades planejadas

- [ ] Cadastro de receitas
- [ ] Cadastro de despesas
- [x] Listagem de movimentações pelo terminal
- [x] Cálculo do total de receitas
- [x] Cálculo do total de despesas
- [x] Cálculo do saldo financeiro
- [ ] Edição de movimentações
- [ ] Exclusão de movimentações
- [ ] Armazenamento permanente de dados
- [ ] Cadastro e autenticação de usuários
- [ ] Painel de controle financeiro

## Funcionalidades implementadas

- [x] Listagem de movimentações financeiras
- [x] Identificação de receitas e despesas
- [x] Cálculo do total de receitas
- [x] Cálculo do total de despesas
- [x] Cálculo do saldo financeiro
- [x] Classificação da situação financeira
- [x] Validação do tipo de movimentação

## Estrutura do motor financeiro

O motor financeiro foi refatorado utilizando funções com responsabilidades específicas, melhorando a organização, a legibilidade, a reutilização e a manutenção do código.

| Função | Responsabilidade |
| --- | --- |
| `calcularReceitas()` | Calcular o total de receitas |
| `calcularDespesas()` | Calcular o total de despesas |
| `calcularSaldo()` | Calcular a diferença entre receitas e despesas |
| `listarMovimentacoes()` | Exibir as movimentações financeiras |
| `exibirResumoFinanceiro()` | Exibir o resumo financeiro |

### Conceitos aplicados

- Funções reutilizáveis;
- Parâmetros e argumentos;
- Retorno de valores;
- Escopo de variáveis;
- Arrays de objetos;
- Estruturas de repetição;
- Estruturas condicionais;
- Separação de responsabilidades;
- Refatoração de código;
- Code Review;
- Testes de regressão.

A refatoração preservou o comportamento do sistema nos sete cenários testados.

## Tecnologias

### Tecnologias iniciais

- HTML5
- CSS3
- JavaScript
- Node.js
- Git
- GitHub

### Tecnologias planejadas

- Express.js
- PostgreSQL
- React

## Como executar o projeto

### Pré-requisitos

- Node.js instalado na máquina.

### Execução

1. Abra a pasta do projeto no VS Code.
2. Abra o terminal na pasta do projeto.
3. Execute o seguinte comando:

```bash
node script.js
```

As movimentações financeiras podem ser alteradas diretamente no array `transacoes`, localizado no arquivo `script.js`.

Cada movimentação possui uma descrição, um tipo e um valor.

### Exemplo de resultado

```text
===== RESUMO FINANCEIRO =====
Total de receitas: R$ 1000
Total de despesas: R$ 300
Saldo final: R$ 700
Situação financeira: Saldo positivo
```

## Objetivo de aprendizado

Desenvolver uma aplicação Full Stack, aplicando conhecimentos de Engenharia de Software, lógica de programação, desenvolvimento front-end, back-end, banco de dados e controle de versões.

O projeto também busca aplicar boas práticas de desenvolvimento, documentação técnica, organização de código e testes de software.

## Testes realizados

Os testes foram realizados manualmente pelo terminal, utilizando o Node.js, com o objetivo de verificar o comportamento do motor financeiro em diferentes cenários.

| ID | Cenário | Resultado |
| --- | --- | --- |
| CT-001 | Saldo positivo | Aprovado |
| CT-002 | Saldo negativo | Aprovado |
| CT-003 | Saldo zerado | Aprovado |
| CT-004 | Array vazio | Aprovado |
| CT-005 | Apenas receitas | Aprovado |
| CT-006 | Apenas despesas | Aprovado |
| CT-007 | Tipo de movimentação inválido | Aprovado |

**Resultado geral:** 7 de 7 testes manuais aprovados.

### Testes de regressão — 04/12/2026

Após a refatoração do motor financeiro, os sete casos de teste foram executados novamente para verificar se as alterações preservaram o comportamento do sistema.

- Total de testes executados: 7
- Testes aprovados: 7
- Testes reprovados: 0
- Taxa de aprovação: 100%

Nenhuma regressão foi identificada nos cenários testados.

## Limitações atuais

Nesta versão, o FinanGest funciona exclusivamente pelo terminal e utiliza dados definidos manualmente no código.

O sistema ainda não possui interface gráfica, armazenamento permanente de dados, autenticação de usuários ou integração com banco de dados.

Suas funcionalidades estão limitadas à listagem e classificação de movimentações, ao cálculo de receitas, despesas e saldo financeiro e à validação do tipo de movimentação.

A validação completa dos valores financeiros e os testes automatizados ainda não foram implementados.

O saldo financeiro calculado representa a diferença entre as receitas e despesas registradas, não necessariamente o lucro contábil do negócio.

## Status do projeto

Em desenvolvimento — Motor financeiro implementado, refatorado em cinco funções reutilizáveis e validado por meio de sete testes manuais de regressão.

### Próxima etapa prevista

Implementação do cadastro de movimentações financeiras.

## Autor

Anderson Roberto — Estudante de Engenharia de Software.
