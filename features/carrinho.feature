# language: pt-br

Funcionalidade: Carrinho de Compras Online

  Como um cliente de e-commerce
  Quero adicionar produtos, aplicar descontos e visualizar o valor total
  Para realizar compras de forma fácil e eficiente

  Cenário: Adicionar um produto ao carrinho vazio
    Dado um carrinho de compras vazio
    E um produto "Notebook" com preço "2500.00" disponível
    Quando adiciono "1" unidade ao carrinho
    Então o carrinho deve conter "1" item
    E o subtotal deve ser "2500.00"

  Cenário: Adicionar múltiplos produtos ao carrinho
    Dado um carrinho vazio
    E um produto "Mouse" com preço "50.00"
    E um produto "Teclado" com preço "150.00"
    Quando adiciono "1" unidade do Mouse
    E adiciono "2" unidades do Teclado
    Então o carrinho deve conter "2" itens diferentes
    E a quantidade total deve ser "3" produtos

  Cenário: Incrementar quantidade de um produto existente
    Dado um carrinho com "1" unidade de "Mouse" adicionada
    Quando adiciono "2" unidades do mesmo "Mouse"
    Então o carrinho deve conter "1" item
    E o Mouse deve ter quantidade "3"

  Cenário: Remover um produto do carrinho
    Dado um carrinho com produtos:
      | Produto  | Quantidade |
      | Notebook | 1          |
      | Mouse    | 2          |
    Quando removo o "Mouse" completamente
    Então o carrinho deve conter "1" item
    E apenas "Notebook" deve estar no carrinho

  Cenário: Remover quantidade parcial de um produto
    Dado um carrinho com "5" unidades de "Teclado"
    Quando removo "2" unidades do "Teclado"
    Então o carrinho deve conter "3" unidades de "Teclado"

  Cenário: Limpar todo o carrinho
    Dado um carrinho com vários produtos e descontos aplicados
    Quando limpo o carrinho
    Então o carrinho deve estar vazio
    E todos os descontos devem ser removidos

  Cenário: Calcular subtotal sem descontos
    Dado um carrinho com:
      | Produto  | Quantidade | Preço  |
      | Notebook | 1          | 2500   |
      | Mouse    | 2          | 50     |
      | Teclado  | 1          | 150    |
    Então o subtotal deve ser "2750.00"

  Cenário: Aplicar desconto ao carrinho
    Dado um carrinho com subtotal "1000.00"
    Quando aplico um desconto de "10%"
    Então o total com desconto deve ser "900.00"

  Cenário: Aplicar múltiplos descontos ao carrinho
    Dado um carrinho com subtotal "1000.00"
    Quando aplico desconto percentual de "10%"
    E aplico desconto fixo de "50.00"
    Então o total final deve ser "850.00"

  Cenário: Impedir adição de produto com estoque insuficiente
    Dado um produto "Monitor" com apenas "3" unidades em estoque
    E um carrinho vazio
    Quando tento adicionar "5" unidades ao carrinho
    Então deve exibir mensagem de erro
    E o carrinho deve permanecer vazio

  Cenário: Manter histórico de operações
    Dado um carrinho vazio
    Quando adiciono um produto
    E removo um produto
    E aplico um desconto
    E limpo o carrinho
    Então o histórico deve registrar todas as operações

  Cenário: Visualizar resumo do carrinho
    Dado um carrinho com:
      | Produto  | Quantidade | Preço |
      | Notebook | 1          | 2500  |
      | Mouse    | 3          | 50    |
    E um desconto de "5%" aplicado
    Quando visualizo o resumo
    Então devo ver:
      | Campo              | Valor   |
      | Quantidade itens   | 2       |
      | Total de produtos  | 4       |
      | Subtotal           | 2650.00 |
      | Desconto           | 132.50  |
      | Total              | 2517.50 |
