/**
 * Classe Carrinho
 * Gerencia os produtos e descontos do carrinho de compras
 * 
 * TDD Ciclo:
 * 1. RED: Teste falha - carrinho vazio, sem métodos
 * 2. GREEN: Implementa adicionar, remover, limpar e calcular total
 * 3. REFACTOR: Adiciona validações, aplica descontos, rastreia histórico
 */
class Carrinho {
  /**
   * Cria um novo carrinho
   */
  constructor() {
    this.itens = []; // Array de {produto, quantidade}
    this.descontos = [];
    this.historico = [];
  }

  /**
   * Adiciona um produto ao carrinho
   * @param {Produto} produto - O produto a adicionar
   * @param {number} quantidade - Quantidade a adicionar
   */
  adicionarProduto(produto, quantidade = 1) {
    if (!produto) {
      throw new Error('Produto não pode ser nulo');
    }
    if (quantidade <= 0) {
      throw new Error('Quantidade deve ser maior que zero');
    }
    if (!produto.estaDisponivel(quantidade)) {
      throw new Error(`Produto "${produto.nome}" não possui estoque suficiente`);
    }

    const itemExistente = this.itens.find((item) => item.produto.id === produto.id);

    if (itemExistente) {
      itemExistente.quantidade += quantidade;
    } else {
      this.itens.push({ produto, quantidade });
    }

    this.historico.push({
      acao: 'adicionar',
      produto: produto.nome,
      quantidade,
      timestamp: new Date(),
    });
  }

  /**
   * Remove um produto do carrinho
   * @param {number} produtoId - ID do produto
   * @param {number} quantidade - Quantidade a remover (se undefined, remove tudo)
   */
  removerProduto(produtoId, quantidade = null) {
    const indice = this.itens.findIndex((item) => item.produto.id === produtoId);

    if (indice === -1) {
      throw new Error('Produto não encontrado no carrinho');
    }

    const item = this.itens[indice];
    const nomeProduto = item.produto.nome;

    if (quantidade === null || quantidade >= item.quantidade) {
      this.itens.splice(indice, 1);
      this.historico.push({
        acao: 'remover',
        produto: nomeProduto,
        quantidade: item.quantidade,
        timestamp: new Date(),
      });
    } else if (quantidade > 0) {
      item.quantidade -= quantidade;
      this.historico.push({
        acao: 'remover',
        produto: nomeProduto,
        quantidade,
        timestamp: new Date(),
      });
    }
  }

  /**
   * Adiciona um desconto ao carrinho
   * @param {Desconto} desconto - O desconto a adicionar
   */
  adicionarDesconto(desconto) {
    if (!desconto) {
      throw new Error('Desconto não pode ser nulo');
    }
    this.descontos.push(desconto);
  }

  /**
   * Remove um desconto do carrinho
   * @param {string} codigoDesconto - Código do desconto
   */
  removerDesconto(codigoDesconto) {
    const indice = this.descontos.findIndex((d) => d.codigo === codigoDesconto);
    if (indice !== -1) {
      this.descontos.splice(indice, 1);
    }
  }

  /**
   * Calcula o valor total do carrinho SEM descontos
   * @returns {number}
   */
  calcularSubtotal() {
    return this.itens.reduce((total, item) => {
      return total + item.produto.calcularValorTotal(item.quantidade);
    }, 0);
  }

  /**
   * Calcula o valor total de descontos
   * @returns {number}
   */
  calcularDescontoTotal() {
    const subtotal = this.calcularSubtotal();
    return this.descontos.reduce((desconto, desc) => {
      return desconto + desc.calcularDesconto(subtotal - desconto);
    }, 0);
  }

  /**
   * Calcula o valor total do carrinho COM descontos
   * @returns {number}
   */
  calcularTotal() {
    const subtotal = this.calcularSubtotal();
    const descontoTotal = this.calcularDescontoTotal();
    return Math.max(0, subtotal - descontoTotal);
  }

  /**
   * Limpa todos os itens do carrinho
   */
  limpar() {
    this.itens = [];
    this.descontos = [];
    this.historico.push({
      acao: 'limpar',
      timestamp: new Date(),
    });
  }

  /**
   * Retorna a quantidade de itens diferentes no carrinho
   * @returns {number}
   */
  obterQuantidadeItens() {
    return this.itens.length;
  }

  /**
   * Retorna a quantidade total de produtos (considerando quantidades)
   * @returns {number}
   */
  obterQuantidadeTotalProdutos() {
    return this.itens.reduce((total, item) => total + item.quantidade, 0);
  }

  /**
   * Retorna uma cópia dos itens do carrinho
   * @returns {Array}
   */
  obterItens() {
    return JSON.parse(JSON.stringify(this.itens));
  }

  /**
   * Verifica se o carrinho está vazio
   * @returns {boolean}
   */
  estaVazio() {
    return this.itens.length === 0;
  }
}

module.exports = Carrinho;
