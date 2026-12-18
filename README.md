# Mine-Marketplace

Aplicação web front-end de um e-commerce de produtos de informática desenvolvida com **HTML5**, **CSS3** e **JavaScript**. 
O projeto possui uma vitrine dinâmica, carrinho de compras persistente no navegador e checkout integrado à API do ViaCEP para preenchimento automático de endereço.

## Funcionalidades

- **Vitrine Dinâmica:** Renderização automática dos produtos a partir de um catálogo em JavaScript.
- **Gerenciamento de Carrinho:**
  - Adição de produtos com incremento automático de quantidade para itens repetidos.
  - Remoção unitária de itens do carrinho.
  - Cálculo automático de subtotais e do valor total da compra.
- **Persistência de Dados:** O estado do carrinho é salvo no `localStorage`, mantendo os itens mesmo após recarregar ou fechar a página.
- **Checkout com Busca de CEP:** Integração assíncrona com a API pública ViaCEP(https://viacep.com.br/) para preencher automaticamente rua, bairro e cidade a partir do CEP informado.
- **Sistema de Notificações:** Alertas visuais personalizados na tela para feedback de erros e feedback de confirmação.

## Tecnologias Utilizadas

- **HTML:** Estrutura semântica da página, formulários e modais de checkout e alerta.
- **CSS:** Estilização com tema escuro, layout responsivo com Flexbox e posicionamento fixo para o modal de checkout e notificações.
- **JavaScript:** Manipulação do DOM, eventos, `localStorage` e consumo de API REST.
- **ViaCEP API:** Consulta gratuita de endereços brasileiros por CEP.

## Estrutura do Projeto

```text
tecloja/
├── imagens/
│   ├── Produto1.jpeg
│   ├── Produto2.jpeg
│   ├── Produto3.jpeg
│   ├── Produto4.jpeg
│   ├── Produto5.png
│   └── Produto6.jpg
├── index.html
├── style.css
└── script.js
