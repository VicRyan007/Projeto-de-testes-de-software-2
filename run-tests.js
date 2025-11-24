#!/usr/bin/env node

/**
 * EXECUTOR DE TESTES SIMPLES PARA TDD
 * Este arquivo simula a execução de testes sem dependência de Jest
 * Mostra o ciclo: RED -> GREEN -> REFACTOR
 */

const Produto = require('./src/Produto');
const Desconto = require('./src/Desconto');
const Carrinho = require('./src/Carrinho');

// Cores para output no terminal
const cores = {
  reset: '\x1b[0m',
  verde: '\x1b[32m',
  vermelho: '\x1b[31m',
  amarelo: '\x1b[33m',
  ciano: '\x1b[36m',
  branco: '\x1b[37m',
};

let totesDixExecutados = 0;
let testesPassados = 0;
let testesFalhados = 0;

function executarTeste(descricao, funcaoTeste) {
  totesDixExecutados++;
  try {
    funcaoTeste();
    console.log(`${cores.verde}✅${cores.reset} ${descricao}`);
    testesPassados++;
  } catch (erro) {
    console.log(`${cores.vermelho}❌${cores.reset} ${descricao}`);
    console.log(`   ${cores.vermelho}${erro.message}${cores.reset}`);
    testesFalhados++;
  }
}

function assertEqual(atual, esperado, mensagem) {
  if (atual !== esperado) {
    throw new Error(`${mensagem || 'Assertion'}: esperado ${esperado}, obtido ${atual}`);
  }
}

function assertThrows(funcao, mensagemEsperada) {
  try {
    funcao();
    throw new Error(`Esperava uma exceção com "${mensagemEsperada}", mas nenhuma foi lançada`);
  } catch (erro) {
    if (!erro.message.includes(mensagemEsperada)) {
      throw new Error(`Mensagem incorreta: "${erro.message}"`);
    }
  }
}

console.log(cores.ciano + '\n' + '='.repeat(60));
console.log('TESTES DE PRODUTO - TDD (Test-Driven Development)');
console.log('='.repeat(60) + cores.reset + '\n');

// Testes de Produto
console.log(cores.amarelo + '📦 CRIAÇÃO DE PRODUTO:' + cores.reset);
executarTeste('Deve criar um produto válido', () => {
  const p = new Produto(1, 'Notebook', 2500, 10);
  assertEqual(p.id, 1);
  assertEqual(p.nome, 'Notebook');
  assertEqual(p.preco, 2500);
  assertEqual(p.estoque, 10);
});

executarTeste('Deve lançar erro com ID inválido', () => {
  assertThrows(() => new Produto(null, 'Produto', 100), 'ID do produto');
});

executarTeste('Deve lançar erro com nome vazio', () => {
  assertThrows(() => new Produto(1, '', 100), 'Nome do produto');
});

executarTeste('Deve lançar erro com preço negativo', () => {
  assertThrows(() => new Produto(1, 'Produto', -10), 'Preço não pode ser negativo');
});

console.log(cores.amarelo + '\n📦 DISPONIBILIDADE DE ESTOQUE:' + cores.reset);
executarTeste('Deve verificar disponibilidade positiva', () => {
  const p = new Produto(1, 'Mouse', 50, 5);
  if (!p.estaDisponivel(3)) throw new Error('Deveria estar disponível');
  if (p.estaDisponivel(10)) throw new Error('Não deveria estar disponível');
});

console.log(cores.amarelo + '\n📦 MANIPULAÇÃO DE ESTOQUE:' + cores.reset);
executarTeste('Deve reduzir estoque', () => {
  const p = new Produto(1, 'Teclado', 150, 10);
  p.reduzirEstoque(3);
  assertEqual(p.estoque, 7);
});

executarTeste('Deve aumentar estoque', () => {
  const p = new Produto(1, 'Monitor', 800, 5);
  p.aumentarEstoque(5);
  assertEqual(p.estoque, 10);
});

console.log(cores.amarelo + '\n📦 CÁLCULO DE VALOR:' + cores.reset);
executarTeste('Deve calcular valor total correto', () => {
  const p = new Produto(1, 'Headset', 200, 20);
  assertEqual(p.calcularValorTotal(5), 1000);
});

// Testes de Desconto
console.log(cores.ciano + '\n' + '='.repeat(60));
console.log('TESTES DE DESCONTO - TDD');
console.log('='.repeat(60) + cores.reset + '\n');

console.log(cores.amarelo + '💰 CRIAÇÃO DE DESCONTO:' + cores.reset);
executarTeste('Deve criar desconto percentual válido', () => {
  const d = new Desconto('percentual', 10, 'DESC10');
  assertEqual(d.tipo, 'percentual');
  assertEqual(d.valor, 10);
  assertEqual(d.ativo, true);
});

executarTeste('Deve lançar erro para percentual > 100%', () => {
  assertThrows(() => new Desconto('percentual', 150), 'Desconto percentual não pode ser maior que 100%');
});

console.log(cores.amarelo + '\n💰 CÁLCULO DE DESCONTO:' + cores.reset);
executarTeste('Deve calcular desconto percentual', () => {
  const d = new Desconto('percentual', 10);
  assertEqual(d.calcularDesconto(100), 10);
  assertEqual(d.calcularDesconto(1000), 100);
});

executarTeste('Deve calcular desconto fixo', () => {
  const d = new Desconto('fixo', 50);
  assertEqual(d.calcularDesconto(200), 50);
});

console.log(cores.amarelo + '\n💰 APLICAÇÃO DE DESCONTO:' + cores.reset);
executarTeste('Deve aplicar desconto percentual', () => {
  const d = new Desconto('percentual', 20);
  assertEqual(d.aplicarDesconto(1000), 800);
});

executarTeste('Deve ativar/desativar desconto', () => {
  const d = new Desconto('percentual', 50);
  assertEqual(d.aplicarDesconto(200), 100);
  d.desativar();
  assertEqual(d.aplicarDesconto(200), 200);
  d.ativar();
  assertEqual(d.aplicarDesconto(200), 100);
});

// Testes de Carrinho
console.log(cores.ciano + '\n' + '='.repeat(60));
console.log('TESTES DE CARRINHO - TDD');
console.log('='.repeat(60) + cores.reset + '\n');

console.log(cores.amarelo + '🛒 CRIAÇÃO E ADIÇÃO:' + cores.reset);
executarTeste('Deve criar carrinho vazio', () => {
  const c = new Carrinho();
  if (!c.estaVazio()) throw new Error('Carrinho deveria estar vazio');
  assertEqual(c.obterQuantidadeItens(), 0);
});

executarTeste('Deve adicionar produto ao carrinho', () => {
  const c = new Carrinho();
  const p = new Produto(1, 'Notebook', 2500, 10);
  c.adicionarProduto(p, 1);
  assertEqual(c.obterQuantidadeItens(), 1);
});

console.log(cores.amarelo + '\n🛒 QUANTIDADE E TOTAL:' + cores.reset);
executarTeste('Deve calcular subtotal corretamente', () => {
  const c = new Carrinho();
  const p1 = new Produto(1, 'Notebook', 2500, 10);
  const p2 = new Produto(2, 'Mouse', 50, 20);
  c.adicionarProduto(p1, 1);
  c.adicionarProduto(p2, 2);
  assertEqual(c.calcularSubtotal(), 2600);
});

executarTeste('Deve incrementar quantidade se produto duplicado', () => {
  const c = new Carrinho();
  const p = new Produto(1, 'Mouse', 50, 20);
  c.adicionarProduto(p, 2);
  c.adicionarProduto(p, 3);
  assertEqual(c.obterQuantidadeItens(), 1);
  assertEqual(c.obterItens()[0].quantidade, 5);
});

console.log(cores.amarelo + '\n🛒 REMOÇÃO:' + cores.reset);
executarTeste('Deve remover produto do carrinho', () => {
  const c = new Carrinho();
  const p1 = new Produto(1, 'Notebook', 2500, 10);
  const p2 = new Produto(2, 'Mouse', 50, 20);
  c.adicionarProduto(p1, 1);
  c.adicionarProduto(p2, 2);
  c.removerProduto(1);
  assertEqual(c.obterQuantidadeItens(), 1);
});

console.log(cores.amarelo + '\n🛒 DESCONTOS:' + cores.reset);
executarTeste('Deve aplicar desconto percentual ao carrinho', () => {
  const c = new Carrinho();
  const p = new Produto(1, 'Produto', 1000, 10);
  const d = new Desconto('percentual', 10);
  c.adicionarProduto(p, 1);
  c.adicionarDesconto(d);
  assertEqual(c.calcularTotal(), 900);
});

executarTeste('Deve aplicar múltiplos descontos', () => {
  const c = new Carrinho();
  const p = new Produto(1, 'Produto', 1000, 10);
  const d1 = new Desconto('percentual', 10);
  const d2 = new Desconto('fixo', 50);
  c.adicionarProduto(p, 1);
  c.adicionarDesconto(d1);
  c.adicionarDesconto(d2);
  // Subtotal: 1000, Desconto 10%: 100, Resta: 900, Desconto fixo: 50, Total: 850
  assertEqual(c.calcularTotal(), 850);
});

console.log(cores.amarelo + '\n🛒 LIMPEZA:' + cores.reset);
executarTeste('Deve limpar o carrinho', () => {
  const c = new Carrinho();
  const p = new Produto(1, 'Produto', 100, 10);
  c.adicionarProduto(p, 5);
  c.limpar();
  if (!c.estaVazio()) throw new Error('Carrinho não está vazio');
  assertEqual(c.calcularSubtotal(), 0);
});

// Resumo
console.log(cores.ciano + '\n' + '='.repeat(60));
console.log('RESUMO DOS TESTES');
console.log('='.repeat(60) + cores.reset);
console.log(`${cores.verde}✅ Testes Passados: ${testesPassados}${cores.reset}`);
console.log(`${cores.vermelho}❌ Testes Falhados: ${testesFalhados}${cores.reset}`);
console.log(`${cores.branco}📊 Total de Testes: ${totesDixExecutados}${cores.reset}\n`);

if (testesFalhados === 0) {
  console.log(cores.verde + '🎉 TODOS OS TESTES PASSARAM! 🎉' + cores.reset + '\n');
  process.exit(0);
} else {
  console.log(cores.vermelho + '⚠️  ALGUNS TESTES FALHARAM' + cores.reset + '\n');
  process.exit(1);
}
