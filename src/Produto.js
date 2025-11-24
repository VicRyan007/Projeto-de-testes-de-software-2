/**
 * Classe Produto
 * Representa um produto que pode ser adicionado ao carrinho
 * 
 * TDD Ciclo:
 * 1. RED: Teste falha - propriedades e métodos não existem
 * 2. GREEN: Implementa Produto com id, nome, preço e estoque
 * 3. REFACTOR: Adiciona validações e métodos úteis
 */
class Produto {
  /**
   * Cria um novo produto
   * @param {number} id - ID único do produto
   * @param {string} nome - Nome do produto
   * @param {number} preco - Preço unitário
   * @param {number} estoque - Quantidade em estoque
   */
  constructor(id, nome, preco, estoque = 0) {
    if (!id || typeof id !== 'number') {
      throw new Error('ID do produto deve ser um número válido');
    }
    if (!nome || typeof nome !== 'string') {
      throw new Error('Nome do produto é obrigatório');
    }
    if (preco < 0) {
      throw new Error('Preço não pode ser negativo');
    }
    if (estoque < 0) {
      throw new Error('Estoque não pode ser negativo');
    }

    this.id = id;
    this.nome = nome;
    this.preco = preco;
    this.estoque = estoque;
  }

  /**
   * Verifica se o produto está disponível em estoque
   * @param {number} quantidade - Quantidade desejada
   * @returns {boolean}
   */
  estaDisponivel(quantidade) {
    return this.estoque >= quantidade;
  }

  /**
   * Reduz o estoque do produto
   * @param {number} quantidade - Quantidade a reduzir
   * @throws {Error} Se a quantidade for maior que o estoque
   */
  reduzirEstoque(quantidade) {
    if (!this.estaDisponivel(quantidade)) {
      throw new Error(`Estoque insuficiente. Disponível: ${this.estoque}, Solicitado: ${quantidade}`);
    }
    this.estoque -= quantidade;
  }

  /**
   * Aumenta o estoque do produto
   * @param {number} quantidade - Quantidade a aumentar
   */
  aumentarEstoque(quantidade) {
    if (quantidade < 0) {
      throw new Error('Quantidade a aumentar não pode ser negativa');
    }
    this.estoque += quantidade;
  }

  /**
   * Calcula o valor total para uma quantidade
   * @param {number} quantidade - Quantidade do produto
   * @returns {number}
   */
  calcularValorTotal(quantidade) {
    return this.preco * quantidade;
  }
}

module.exports = Produto;
