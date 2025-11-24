/**
 * Testes Unitários para a classe Produto
 * Aplicando TDD - Teste First
 */
const Produto = require('../src/Produto');

describe('Produto - TDD Tests', () => {
  // ============================================
  // 1. TESTES DE CRIAÇÃO (RED -> GREEN)
  // ============================================
  describe('Criação de Produto', () => {
    test('Deve criar um produto com id, nome, preço e estoque', () => {
      const produto = new Produto(1, 'Notebook', 2500.0, 10);

      expect(produto.id).toBe(1);
      expect(produto.nome).toBe('Notebook');
      expect(produto.preco).toBe(2500.0);
      expect(produto.estoque).toBe(10);
    });

    test('Deve criar um produto com estoque padrão de 0', () => {
      const produto = new Produto(2, 'Mouse', 50.0);

      expect(produto.estoque).toBe(0);
    });

    test('Deve lançar erro se ID é inválido', () => {
      expect(() => new Produto(null, 'Produto', 100)).toThrow('ID do produto deve ser um número válido');
      expect(() => new Produto('abc', 'Produto', 100)).toThrow('ID do produto deve ser um número válido');
    });

    test('Deve lançar erro se nome é inválido', () => {
      expect(() => new Produto(1, '', 100)).toThrow('Nome do produto é obrigatório');
      expect(() => new Produto(1, null, 100)).toThrow('Nome do produto é obrigatório');
    });

    test('Deve lançar erro se preço é negativo', () => {
      expect(() => new Produto(1, 'Produto', -10)).toThrow('Preço não pode ser negativo');
    });

    test('Deve lançar erro se estoque é negativo', () => {
      expect(() => new Produto(1, 'Produto', 100, -5)).toThrow('Estoque não pode ser negativo');
    });
  });

  // ============================================
  // 2. TESTES DE DISPONIBILIDADE (RED -> GREEN)
  // ============================================
  describe('Disponibilidade de Estoque', () => {
    let produto;

    beforeEach(() => {
      produto = new Produto(1, 'Teclado', 150.0, 5);
    });

    test('Deve retornar true quando produto está disponível', () => {
      expect(produto.estaDisponivel(5)).toBe(true);
      expect(produto.estaDisponivel(3)).toBe(true);
      expect(produto.estaDisponivel(1)).toBe(true);
    });

    test('Deve retornar false quando estoque é insuficiente', () => {
      expect(produto.estaDisponivel(6)).toBe(false);
      expect(produto.estaDisponivel(10)).toBe(false);
    });

    test('Deve retornar true quando quantidade é zero', () => {
      expect(produto.estaDisponivel(0)).toBe(true);
    });
  });

  // ============================================
  // 3. TESTES DE MANIPULAÇÃO DE ESTOQUE (REFACTOR)
  // ============================================
  describe('Manipulação de Estoque', () => {
    let produto;

    beforeEach(() => {
      produto = new Produto(1, 'Monitor', 800.0, 10);
    });

    test('Deve reduzir o estoque corretamente', () => {
      produto.reduzirEstoque(3);

      expect(produto.estoque).toBe(7);
    });

    test('Deve reduzir o estoque para zero', () => {
      produto.reduzirEstoque(10);

      expect(produto.estoque).toBe(0);
    });

    test('Deve lançar erro ao reduzir estoque insuficiente', () => {
      expect(() => produto.reduzirEstoque(15)).toThrow(
        /Estoque insuficiente. Disponível: 10, Solicitado: 15/
      );
    });

    test('Deve aumentar o estoque corretamente', () => {
      produto.aumentarEstoque(5);

      expect(produto.estoque).toBe(15);
    });

    test('Deve lançar erro ao aumentar com quantidade negativa', () => {
      expect(() => produto.aumentarEstoque(-5)).toThrow(
        'Quantidade a aumentar não pode ser negativa'
      );
    });
  });

  // ============================================
  // 4. TESTES DE CÁLCULO DE VALOR (REFACTOR)
  // ============================================
  describe('Cálculo de Valor Total', () => {
    let produto;

    beforeEach(() => {
      produto = new Produto(1, 'Headset', 200.0, 20);
    });

    test('Deve calcular o valor total corretamente', () => {
      expect(produto.calcularValorTotal(1)).toBe(200.0);
      expect(produto.calcularValorTotal(5)).toBe(1000.0);
      expect(produto.calcularValorTotal(2)).toBe(400.0);
    });

    test('Deve retornar zero para quantidade zero', () => {
      expect(produto.calcularValorTotal(0)).toBe(0);
    });

    test('Deve calcular valor total com preço decimal', () => {
      const produtoDecimal = new Produto(2, 'Pulseira', 49.99, 15);

      expect(produtoDecimal.calcularValorTotal(3)).toBeCloseTo(149.97);
    });
  });

  // ============================================
  // 5. TESTE DE INTEGRAÇÃO SIMPLES (REFACTOR)
  // ============================================
  describe('Ciclo Completo de Produto', () => {
    test('Deve passar por um ciclo completo: criar -> verificar -> reduzir -> aumentar', () => {
      const produto = new Produto(1, 'Webcam', 300.0, 5);

      expect(produto.estaDisponivel(5)).toBe(true);

      produto.reduzirEstoque(2);
      expect(produto.estoque).toBe(3);

      produto.aumentarEstoque(4);
      expect(produto.estoque).toBe(7);

      expect(produto.calcularValorTotal(2)).toBe(600.0);
    });
  });
});
