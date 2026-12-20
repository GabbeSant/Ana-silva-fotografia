# Ana Silva Fotografia

Criei a primeira versão deste portfólio fictício durante uma **prova prática de Desenvolvimento Web** da graduação em Análise e Desenvolvimento de Sistemas da Faculdade SENAI. Desenvolvi as quatro páginas em **HTML e CSS**, em **1h30 a 2h**, **sem uso de inteligência artificial**.

Na revisão posterior para o portfólio, usei IA para reformular a interface, gerar as novas imagens de fauna e acrescentar interações em JavaScript.

[Conheça a prova original](prova.html) · [Abra as quatro páginas da prova](prova/index.html) · [Veja a captura da entrega](docs/screenshots/prova-original.jpg)

![Página inicial com a chamada A natureza em foco e a imagem de um tucano](docs/screenshots/inicio.png)

[Ver a galeria completa](docs/screenshots/galeria.png) · [Ver uma ampliação no celular](docs/screenshots/ampliacao.png)

## Navegação

| Página | O que experimentar |
| --- | --- |
| [Início](index.html) | Percorra a série pelos botões e abra a imagem selecionada. |
| [Biografia](biografia.html) | Leia a apresentação da personagem. |
| [Galeria](galeria.html) | Abra uma das seis imagens. Use as setas para navegar e `Esc` para fechar. |
| [Contato](contato.html) | Use dados fictícios para validar os campos, conferir a prévia e limpar o formulário. |
| [Prova original](prova.html) | Confira a captura da entrega e navegue pela versão feita na avaliação. |

Com uma imagem aberta, a URL identifica a seleção, como em `galeria.html#araras`. O contato funciona apenas como prévia no navegador. Nenhuma mensagem é enviada ou armazenada pela aplicação.

## Execução local

Abra [index.html](index.html) em um navegador atualizado. Para reproduzir o acesso por HTTP, execute o comando na raiz deste repositório com Python 3 instalado.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Acesse [o servidor local](http://127.0.0.1:8000/). No Windows, também é possível usar `py` no lugar de `python`. Encerre com `Ctrl+C`.

O projeto usa caminhos relativos e pode ser servido pela raiz do repositório no GitHub Pages, sem etapa de compilação.

## Organização e evolução

As quatro páginas do redesign e a [apresentação da prova](docs/screenshots/apresentacao-prova.png) ficam na navegação principal. A pasta [assets/](assets/) reúne o [estilo compartilhado](assets/style.css), a [navegação da série](assets/serie.js), a [prévia de contato](assets/contato.js) e as [imagens](assets/images/). As capturas do navegador ficam em [docs/screenshots/](docs/screenshots/).

Na pasta [prova/](prova/), a cópia navegável preserva o [CSS da avaliação](prova/css/style.css), os textos e as [imagens originais](prova/images/). Para exibi-la aqui, ajustei caminhos e marcação, incluí um link de retorno e desativei o envio do formulário. Os estilos adicionais para navegação e telas menores ficam separados em [exibicao.css](prova/css/exibicao.css). A captura da entrega foi feita antes dessas adaptações.

| Etapa | Escopo |
| --- | --- |
| Prova prática | Página inicial, biografia, galeria de seis imagens com legendas e formulário de contato. |
| Correções | Caminhos relativos, títulos semânticos, rótulos, descrições coerentes com as imagens e layout adaptável. |
| Redesign posterior | Identidade editorial, seleção manual na capa, galeria ampliável com diálogo nativo e navegação por teclado, validação e prévia local. |

## Créditos

Projeto acadêmico de [Gabriel Santoni Espindola](https://github.com/GabbeSant). Ana Silva é uma personagem fictícia. As imagens da prova foram incluídas com autorização para publicação. As seis imagens de fauna do redesign foram geradas por IA com a ferramenta de geração de imagens da OpenAI. Elas não documentam locais ou expedições reais.
