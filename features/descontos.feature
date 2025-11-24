# language: pt-br

Funcionalidade: Sistema de Descontos do E-commerce

  Como um gerente de promoções
  Quero aplicar descontos no carrinho de compras
  Para incentivar compras e aumentar vendas

  Cenário: Aplicar desconto percentual
    Dado um carrinho de compras vazio
    E adicionei um produto com valor "100.00"
    Quando aplico um desconto percentual de "10%"
    Então o valor final deve ser "90.00"

  Cenário: Aplicar desconto fixo
    Dado um carrinho com subtotal de "500.00"
    Quando aplico um desconto fixo de "50.00"
    Então o valor final deve ser "450.00"

  Cenário: Limitar desconto fixo ao valor total
    Dado um carrinho com subtotal de "50.00"
    Quando aplico um desconto fixo de "100.00"
    Então o valor final deve ser "0.00"

  Cenário: Aplicar múltiplos descontos sequencialmente
    Dado um carrinho com subtotal de "1000.00"
    Quando aplico um desconto percentual de "20%"
    E aplico um desconto fixo de "50.00"
    Então o valor final deve ser "750.00"

  Cenário: Desativar um desconto
    Dado um desconto percentual de "25%" código "PROMO25"
    Quando desativo o desconto
    E aplico ao valor "400.00"
    Então o desconto não deve ser aplicado

  Cenário: Reativar um desconto desativado
    Dado um desconto percentual de "25%" que foi desativado
    Quando reativo o desconto
    E aplico ao valor "400.00"
    Então deve aplicar desconto de "100.00"

  Cenário: Impedir desconto percentual acima de 100%
    Quando tento criar um desconto percentual de "150%"
    Então deve exibir erro de desconto inválido

  Cenário: Usar código de desconto
    Dado um desconto com código "BLACKFRIDAY50"
    Quando aplico o desconto
    Então o sistema deve reconhecer o código
