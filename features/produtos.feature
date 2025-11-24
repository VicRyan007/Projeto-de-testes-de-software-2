# language: pt-br

Funcionalidade: Gerenciamento de Produtos no E-commerce

  Como um administrador do e-commerce
  Quero gerenciar produtos com id, nome, preço e estoque
  Para manter o controle de inventário

  Cenário: Criar um novo produto com informações válidas
    Dado um novo produto com id "1", nome "Notebook" e preço "2500.00"
    Quando adiciono "10" unidades ao estoque
    Então o produto deve ter estoque de "10" unidades
    E o produto deve estar disponível

  Cenário: Verificar disponibilidade de produto em estoque
    Dado um produto "Teclado" com preço "150.00" e estoque de "5"
    Quando verifico disponibilidade de "3" unidades
    Então o produto deve estar disponível
    Quando verifico disponibilidade de "10" unidades
    Então o produto não deve estar disponível

  Cenário: Reduzir estoque ao vender um produto
    Dado um produto "Mouse" com estoque de "20" unidades
    Quando reduzo estoque em "5" unidades
    Então o produto deve ter estoque de "15" unidades

  Cenário: Impedir venda com estoque insuficiente
    Dado um produto "Monitor" com estoque de "3" unidades
    Quando tento vender "5" unidades
    Então deve exibir erro de estoque insuficiente

  Cenário: Aumentar estoque do produto
    Dado um produto "Webcam" com estoque de "5" unidades
    Quando adiciono "7" unidades
    Então o produto deve ter estoque de "12" unidades

  Cenário: Calcular valor total de um produto
    Dado um produto "Headset" com preço "200.00"
    Quando calculo o valor total para "3" unidades
    Então o valor total deve ser "600.00"
