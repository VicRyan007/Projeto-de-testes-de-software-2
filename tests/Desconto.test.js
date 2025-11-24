/**
 * Testes Unitários para a classe Desconto
 * Aplicando TDD - Teste First
 */
const Desconto = require('../src/Desconto');

describe('Desconto - TDD Tests', () => {
  // ============================================
  // 1. TESTES DE CRIAÇÃO (RED -> GREEN)
  // ============================================
  describe('Criação de Desconto', () => {
    test('Deve criar um desconto percentual válido', () => {
      const desconto = new Desconto('percentual', 10, 'DESCONTO10');

      expect(desconto.tipo).toBe('percentual');
      expect(desconto.valor).toBe(10);
      expect(desconto.codigo).toBe('DESCONTO10');
      expect(desconto.ativo).toBe(true);
    });

    test('Deve criar um desconto fixo válido', () => {
      const desconto = new Desconto('fixo', 50.0, 'DESCONTO50');

      expect(desconto.tipo).toBe('fixo');
      expect(desconto.valor).toBe(50.0);
      expect(desconto.codigo).toBe('DESCONTO50');
      expect(desconto.ativo).toBe(true);
    });

    test('Deve criar desconto com código vazio', () => {
      const desconto = new Desconto('percentual', 15);

      expect(desconto.codigo).toBe('');
      expect(desconto.ativo).toBe(true);
    });

    test('Deve lançar erro para tipo de desconto inválido', () => {
      expect(() => new Desconto('invalido', 10)).toThrow(
        "Tipo de desconto deve ser 'percentual' ou 'fixo'"
      );
    });

    test('Deve lançar erro para valor negativo', () => {
      expect(() => new Desconto('percentual', -10)).toThrow(
        'Valor do desconto não pode ser negativo'
      );
    });

    test('Deve lançar erro para percentual maior que 100', () => {
      expect(() => new Desconto('percentual', 150)).toThrow(
        'Desconto percentual não pode ser maior que 100%'
      );
    });

    test('Deve aceitar percentual de até 100', () => {
      const desconto = new Desconto('percentual', 100);

      expect(desconto.valor).toBe(100);
    });
  });

  // ============================================
  // 2. TESTES DE CÁLCULO DE DESCONTO (RED -> GREEN)
  // ============================================
  describe('Cálculo de Desconto Percentual', () => {
    test('Deve calcular 10% de desconto corretamente', () => {
      const desconto = new Desconto('percentual', 10);

      expect(desconto.calcularDesconto(100)).toBe(10);
      expect(desconto.calcularDesconto(500)).toBe(50);
      expect(desconto.calcularDesconto(1000)).toBe(100);
    });

    test('Deve calcular 50% de desconto corretamente', () => {
      const desconto = new Desconto('percentual', 50);

      expect(desconto.calcularDesconto(200)).toBe(100);
      expect(desconto.calcularDesconto(1000)).toBe(500);
    });

    test('Deve calcular 100% de desconto corretamente', () => {
      const desconto = new Desconto('percentual', 100);

      expect(desconto.calcularDesconto(100)).toBe(100);
    });

    test('Deve retornar zero de desconto quando inativo', () => {
      const desconto = new Desconto('percentual', 50);
      desconto.desativar();

      expect(desconto.calcularDesconto(200)).toBe(0);
    });
  });

  // ============================================
  // 3. TESTES DE CÁLCULO DE DESCONTO FIXO (RED -> GREEN)
  // ============================================
  describe('Cálculo de Desconto Fixo', () => {
    test('Deve aplicar desconto fixo de 50 reais', () => {
      const desconto = new Desconto('fixo', 50);

      expect(desconto.calcularDesconto(200)).toBe(50);
      expect(desconto.calcularDesconto(500)).toBe(50);
    });

    test('Deve limitar desconto fixo ao valor total', () => {
      const desconto = new Desconto('fixo', 100);

      expect(desconto.calcularDesconto(50)).toBe(50); // Não pode descontar mais que o total
      expect(desconto.calcularDesconto(150)).toBe(100);
    });

    test('Deve retornar zero para desconto fixo quando inativo', () => {
      const desconto = new Desconto('fixo', 100);
      desconto.desativar();

      expect(desconto.calcularDesconto(500)).toBe(0);
    });
  });

  // ============================================
  // 4. TESTES DE APLICAÇÃO DE DESCONTO (REFACTOR)
  // ============================================
  describe('Aplicar Desconto (Valor Final)', () => {
    test('Deve retornar valor correto com desconto percentual', () => {
      const desconto = new Desconto('percentual', 10);

      expect(desconto.aplicarDesconto(100)).toBe(90);
      expect(desconto.aplicarDesconto(1000)).toBe(900);
    });

    test('Deve retornar valor correto com desconto fixo', () => {
      const desconto = new Desconto('fixo', 50);

      expect(desconto.aplicarDesconto(200)).toBe(150);
      expect(desconto.aplicarDesconto(500)).toBe(450);
    });

    test('Deve nunca retornar valor negativo', () => {
      const desconto = new Desconto('fixo', 100);

      expect(desconto.aplicarDesconto(50)).toBe(0); // Resultado seria -50, retorna 0
    });

    test('Deve retornar valor original quando desconto inativo', () => {
      const desconto = new Desconto('percentual', 50);
      desconto.desativar();

      expect(desconto.aplicarDesconto(200)).toBe(200);
    });
  });

  // ============================================
  // 5. TESTES DE ATIVAÇÃO/DESATIVAÇÃO (REFACTOR)
  // ============================================
  describe('Ativação e Desativação', () => {
    let desconto;

    beforeEach(() => {
      desconto = new Desconto('percentual', 20, 'BLACK20');
    });

    test('Desconto deve estar ativo por padrão', () => {
      expect(desconto.ativo).toBe(true);
    });

    test('Deve desativar um desconto', () => {
      desconto.desativar();

      expect(desconto.ativo).toBe(false);
      expect(desconto.calcularDesconto(100)).toBe(0);
    });

    test('Deve reativar um desconto', () => {
      desconto.desativar();
      expect(desconto.ativo).toBe(false);

      desconto.ativar();
      expect(desconto.ativo).toBe(true);
      expect(desconto.calcularDesconto(100)).toBe(20);
    });
  });

  // ============================================
  // 6. TESTE DE INTEGRAÇÃO (REFACTOR)
  // ============================================
  describe('Ciclo Completo de Desconto', () => {
    test('Deve passar por um ciclo completo: criar -> aplicar -> desativar -> ativar', () => {
      const desconto = new Desconto('percentual', 25, 'PROMO25');

      expect(desconto.aplicarDesconto(400)).toBe(300);

      desconto.desativar();
      expect(desconto.aplicarDesconto(400)).toBe(400);

      desconto.ativar();
      expect(desconto.aplicarDesconto(400)).toBe(300);
    });
  });
});
