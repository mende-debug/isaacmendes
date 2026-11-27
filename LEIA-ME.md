# Portfólio do Isaac — como editar

Site estático: sem instalar nada. Abra os arquivos no editor e salve.

## Onde mexer
| Quero mudar... | Arquivo |
|---|---|
| Textos, projetos, links, WhatsApp, prints | `js/dados.js` (tudo está comentado) |
| Cores das duas versões | `css/site.css`, bloco **TEMAS** no topo |
| Tamanhos, espaços, layout | `css/site.css` |

## As duas versões
- `index.html` — roxo + preto
- `roxo-branco.html` — roxo + branco

As duas leem o mesmo `js/dados.js`. Os textos mudam nas duas de uma vez.
Quando escolher uma, deixe-a como `index.html` (é a página que abre no endereço do site).

## Para ver no PC
Dê dois cliques em `index.html`. Se alguma imagem não aparecer, rode `python -m http.server` na pasta e abra `http://localhost:8000`.

## Pendências (rascunho)
- `whatsapp` em `js/dados.js` está vazio: sem número, o botão não aparece.
- Prints do CRM Flow, Radar de Leads e Art Cortes: coloque em `assets/` e preencha `imagem`.
- Conferir os textos do CRM Flow e do Radar de Leads (vieram do histórico das conversas).
- Confirmar com o Airton que pode aparecer no portfólio.

Versões antigas ficam em `versoes/`.
