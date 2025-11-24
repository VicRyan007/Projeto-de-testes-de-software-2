/**
 * Classe Desconto
 * Aplica descontos ao carrinho de compras
 * 
 * TDD Ciclo:
 * 1. RED: Teste falha - tipos de desconto não implementados
 * 2. GREEN: Implementa desconto percentual e fixo
 * 3. REFACTOR: Valida descontos, aplica máximo 100%
 */
class Desconto {
  /**
   * Cria um novo desconto
   * @param {string} tipo - 'percentual' ou 'fixo'
   * @param {number} valor - Valor do desconto
   * @param {string} codigo - Código do desconto (opcional)
   */
  constructor(tipo, valor, codigo = '') {
    if (!['percentual', 'fixo'].includes(tipo)) {
      throw new Error("Tipo de desconto deve ser 'percentual' ou 'fixo'");
    }
    if (valor < 0) {
      throw new Error('Valor do desconto não pode ser negativo');
    }
    if (tipo === 'percentual' && valor > 100) {
      throw new Error('Desconto percentual não pode ser maior que 100%');
    }

    this.tipo = tipo;
    this.valor = valor;
    this.codigo = codigo;
    this.ativo = true;
  }

  /**
   * Calcula o valor do desconto
   * @param {number} valorTotal - Valor total antes do desconto
   * @returns {number}
   */
  calcularDesconto(valorTotal) {
    if (!this.ativo) {
      return 0;
    }

    if (this.tipo === 'percentual') {
      return (valorTotal * this.valor) / 100;
    } else {
      // Desconto fixo
      return Math.min(this.valor, valorTotal);
    }
  }

  /**
   * Calcula o valor final com desconto
   * @param {number} valorTotal - Valor total antes do desconto
   * @returns {number}
   */
  aplicarDesconto(valorTotal) {
    const desconto = this.calcularDesconto(valorTotal);
    return Math.max(0, valorTotal - desconto);
  }

  /**
   * Desativa o desconto
   */
  desativar() {
    this.ativo = false;
  }

  /**
   * Ativa o desconto
   */
  ativar() {
    this.ativo = true;
  }
}

module.exports = Desconto;
