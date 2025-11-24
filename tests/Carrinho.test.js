/**
 * Testes Unitários para a classe Carrinho
 * Aplicando TDD - Teste First
 */
const Carrinho = require('../src/Carrinho');
const Produto = require('../src/Produto');
const Desconto = require('../src/Desconto');

describe('Carrinho - TDD Tests', () => {
  let carrinho;
  let produto1;
  let produto2;
  let produto3;

  beforeEach(() => {
    carrinho = new Carrinho();
    produto1 = new Produto(1, 'Notebook', 2500.0, 10);
    produto2 = new Produto(2, 'Mouse', 50.0, 20);
    produto3 = new Produto(3, 'Teclado', 150.0, 15);
  });

  // ============================================
  // 1. TESTES DE CRIAÇÃO (RED -> GREEN)
  // ============================================
  describe('Criação de Carrinho', () => {
    test('Deve criar um carrinho vazio', () => {
      expect(carrinho.estaVazio()).toBe(true);
      expect(carrinho.obterQuantidadeItens()).toBe(0);
      expect(carrinho.calcularSubtotal()).toBe(0);
    });

    test('Deve ter arrays de itens, descontos e histórico vazios', () => {
      expect(carrinho.itens).toEqual([]);
      expect(carrinho.descontos).toEqual([]);
      expect(carrinho.historico).toEqual([]);
    });
  });

  // ============================================
  // 2. TESTES DE ADIÇÃO DE PRODUTOS (RED -> GREEN)
  // ============================================
  describe('Adicionar Produtos', () => {
    test('Deve adicionar um produto ao carrinho', () => {
      carrinho.adicionarProduto(produto1, 2);

      expect(carrinho.obterQuantidadeItens()).toBe(1);
      expect(carrinho.estaVazio()).toBe(false);
    });

    test('Deve adicionar múltiplos produtos diferentes', () => {
      carrinho.adicionarProduto(produto1, 1);
      carrinho.adicionarProduto(produto2, 2);
      carrinho.adicionarProduto(produto3, 1);

      expect(carrinho.obterQuantidadeItens()).toBe(3);
    });

    test('Deve incrementar quantidade se produto já existe', () => {
      carrinho.adicionarProduto(produto1, 2);
      carrinho.adicionarProduto(produto1, 3);

      expect(carrinho.obterQuantidadeItens()).toBe(1);
      expect(carrinho.obterItens()[0].quantidade).toBe(5);
    });

    test('Deve usar quantidade padrão de 1', () => {
      carrinho.adicionarProduto(produto1);

      expect(carrinho.obterItens()[0].quantidade).toBe(1);
    });

    test('Deve lançar erro ao adicionar quantidade inválida', () => {
      expect(() => carrinho.adicionarProduto(produto1, 0)).toThrow(
        'Quantidade deve ser maior que zero'
      );
      expect(() => carrinho.adicionarProduto(produto1, -5)).toThrow(
        'Quantidade deve ser maior que zero'
      );
    });

    test('Deve lançar erro se produto é nulo', () => {
      expect(() => carrinho.adicionarProduto(null, 1)).toThrow(
        'Produto não pode ser nulo'
      );
    });

    test('Deve lançar erro se não há estoque suficiente', () => {
      expect(() => carrinho.adicionarProduto(produto1, 15)).toThrow(
        /não possui estoque suficiente/
      );
    });

    test('Deve registrar no histórico', () => {
      carrinho.adicionarProduto(produto1, 2);

      expect(carrinho.historico.length).toBe(1);
      expect(carrinho.historico[0].acao).toBe('adicionar');
      expect(carrinho.historico[0].produto).toBe('Notebook');
      expect(carrinho.historico[0].quantidade).toBe(2);
    });
  });

  // ============================================
  // 3. TESTES DE REMOÇÃO DE PRODUTOS (RED -> GREEN)
  // ============================================
  describe('Remover Produtos', () => {
    beforeEach(() => {
      carrinho.adicionarProduto(produto1, 3);
      carrinho.adicionarProduto(produto2, 2);
    });

    test('Deve remover um produto completamente', () => {
      carrinho.removerProduto(1);

      expect(carrinho.obterQuantidadeItens()).toBe(1);
      expect(carrinho.obterItens()[0].produto.id).toBe(2);
    });

    test('Deve remover quantidade parcial de um produto', () => {
      carrinho.removerProduto(1, 2);

      expect(carrinho.obterQuantidadeItens()).toBe(2);
      expect(carrinho.obterItens()[0].quantidade).toBe(1);
    });

    test('Deve remover toda a quantidade se informada é maior', () => {
      carrinho.removerProduto(1, 5);

      expect(carrinho.obterQuantidadeItens()).toBe(1);
    });

    test('Deve lançar erro ao remover produto inexistente', () => {
      expect(() => carrinho.removerProduto(999)).toThrow(
        'Produto não encontrado no carrinho'
      );
    });

    test('Deve registrar no histórico', () => {
      carrinho.historico = []; // Limpa histórico anterior
      carrinho.removerProduto(1);

      expect(carrinho.historico[0].acao).toBe('remover');
      expect(carrinho.historico[0].produto).toBe('Notebook');
    });
  });

  // ============================================
  // 4. TESTES DE LIMPEZA (RED -> GREEN)
  // ============================================
  describe('Limpar Carrinho', () => {
    test('Deve esvaziar o carrinho completamente', () => {
      carrinho.adicionarProduto(produto1, 2);
      carrinho.adicionarProduto(produto2, 1);

      expect(carrinho.obterQuantidadeItens()).toBe(2);

      carrinho.limpar();

      expect(carrinho.estaVazio()).toBe(true);
      expect(carrinho.obterQuantidadeItens()).toBe(0);
      expect(carrinho.calcularSubtotal()).toBe(0);
    });

    test('Deve remover descontos ao limpar', () => {
      carrinho.adicionarProduto(produto1, 1);
      carrinho.adicionarDesconto(new Desconto('percentual', 10));

      carrinho.limpar();

      expect(carrinho.descontos.length).toBe(0);
    });

    test('Deve registrar no histórico', () => {
      carrinho.adicionarProduto(produto1, 1);
      carrinho.historico = [];
      carrinho.limpar();

      expect(carrinho.historico[0].acao).toBe('limpar');
    });
  });

  // ============================================
  // 5. TESTES DE CÁLCULO DE SUBTOTAL (REFACTOR)
  // ============================================
  describe('Calcular Subtotal', () => {
    test('Deve retornar 0 para carrinho vazio', () => {
      expect(carrinho.calcularSubtotal()).toBe(0);
    });

    test('Deve calcular subtotal com um produto', () => {
      carrinho.adicionarProduto(produto1, 2);

      expect(carrinho.calcularSubtotal()).toBe(5000.0);
    });

    test('Deve calcular subtotal com múltiplos produtos', () => {
      carrinho.adicionarProduto(produto1, 1); // 2500
      carrinho.adicionarProduto(produto2, 2); // 100
      carrinho.adicionarProduto(produto3, 1); // 150

      expect(carrinho.calcularSubtotal()).toBe(2750.0);
    });

    test('Deve incluir quantidade na multiplicação', () => {
      carrinho.adicionarProduto(produto2, 5);

      expect(carrinho.calcularSubtotal()).toBe(250.0);
    });
  });

  // ============================================
  // 6. TESTES DE DESCONTOS (REFACTOR)
  // ============================================
  describe('Adicionar e Remover Descontos', () => {
    test('Deve adicionar um desconto', () => {
      const desconto = new Desconto('percentual', 10, 'DESC10');
      carrinho.adicionarDesconto(desconto);

      expect(carrinho.descontos.length).toBe(1);
    });

    test('Deve adicionar múltiplos descontos', () => {
      carrinho.adicionarDesconto(new Desconto('percentual', 10, 'DESC10'));
      carrinho.adicionarDesconto(new Desconto('fixo', 50, 'DESC50'));

      expect(carrinho.descontos.length).toBe(2);
    });

    test('Deve remover desconto por código', () => {
      carrinho.adicionarDesconto(new Desconto('percentual', 10, 'DESC10'));
      carrinho.adicionarDesconto(new Desconto('fixo', 50, 'DESC50'));

      carrinho.removerDesconto('DESC10');

      expect(carrinho.descontos.length).toBe(1);
      expect(carrinho.descontos[0].codigo).toBe('DESC50');
    });

    test('Deve lançar erro ao adicionar desconto nulo', () => {
      expect(() => carrinho.adicionarDesconto(null)).toThrow(
        'Desconto não pode ser nulo'
      );
    });
  });

  // ============================================
  // 7. TESTES DE CÁLCULO TOTAL COM DESCONTO (REFACTOR)
  // ============================================
  describe('Calcular Total com Descontos', () => {
    beforeEach(() => {
      carrinho.adicionarProduto(produto1, 1); // 2500
      carrinho.adicionarProduto(produto2, 2); // 100
    });

    test('Deve aplicar desconto percentual corretamente', () => {
      carrinho.adicionarDesconto(new Desconto('percentual', 10));

      const subtotal = carrinho.calcularSubtotal(); // 2600
      const total = carrinho.calcularTotal();
      expect(total).toBe(2340.0); // 2600 - 260
    });

    test('Deve aplicar desconto fixo corretamente', () => {
      carrinho.adicionarDesconto(new Desconto('fixo', 100));

      const total = carrinho.calcularTotal();
      expect(total).toBe(2500.0); // 2600 - 100
    });

    test('Deve aplicar múltiplos descontos sequencialmente', () => {
      carrinho.adicionarDesconto(new Desconto('percentual', 10)); // 260
      carrinho.adicionarDesconto(new Desconto('fixo', 100));

      const desconto1 = 2600 * 0.1; // 260
      const desconto2 = Math.min(100, 2600 - 260); // 100
      const total = carrinho.calcularTotal();

      expect(total).toBe(2240.0); // 2600 - 260 - 100
    });

    test('Deve retornar 0 se desconto for maior que subtotal', () => {
      carrinho.adicionarDesconto(new Desconto('fixo', 5000));

      const total = carrinho.calcularTotal();
      expect(total).toBe(0);
    });

    test('Deve retornar subtotal sem descontos', () => {
      const subtotal = carrinho.calcularSubtotal();
      const total = carrinho.calcularTotal();

      expect(total).toBe(subtotal);
    });
  });

  // ============================================
  // 8. TESTES DE QUANTIDADE (REFACTOR)
  // ============================================
  describe('Obter Quantidades', () => {
    test('Deve retornar quantidade de itens diferentes', () => {
      carrinho.adicionarProduto(produto1, 5);
      carrinho.adicionarProduto(produto2, 3);

      expect(carrinho.obterQuantidadeItens()).toBe(2);
    });

    test('Deve retornar quantidade total de produtos', () => {
      carrinho.adicionarProduto(produto1, 5);
      carrinho.adicionarProduto(produto2, 3);
      carrinho.adicionarProduto(produto3, 2);

      expect(carrinho.obterQuantidadeTotalProdutos()).toBe(10);
    });

    test('Deve retornar 0 para carrinho vazio', () => {
      expect(carrinho.obterQuantidadeItens()).toBe(0);
      expect(carrinho.obterQuantidadeTotalProdutos()).toBe(0);
    });
  });

  // ============================================
  // 9. TESTE DE INTEGRAÇÃO COMPLETA (REFACTOR)
  // ============================================
  describe('Ciclo Completo do Carrinho', () => {
    test('Deve passar por um ciclo completo: adicionar -> descontar -> remover -> limpar', () => {
      // Adiciona produtos
      carrinho.adicionarProduto(produto1, 2);
      carrinho.adicionarProduto(produto2, 3);

      expect(carrinho.obterQuantidadeItens()).toBe(2);
      expect(carrinho.calcularSubtotal()).toBe(5150.0);

      // Aplica desconto
      carrinho.adicionarDesconto(new Desconto('percentual', 20));
      expect(carrinho.calcularDescontoTotal()).toBeCloseTo(1030.0);
      expect(carrinho.calcularTotal()).toBeCloseTo(4120.0);

      // Remove um item
      carrinho.removerProduto(2);
      expect(carrinho.obterQuantidadeItens()).toBe(1);

      // Limpa
      carrinho.limpar();
      expect(carrinho.estaVazio()).toBe(true);
      expect(carrinho.calcularTotal()).toBe(0);

      // Verifica histórico
      expect(carrinho.historico.length).toBeGreaterThan(0);
    });
  });
});
