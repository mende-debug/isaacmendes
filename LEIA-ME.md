# Portfólio do Isaac — como editar

Site estático: sem instalar nada. Abra os arquivos no editor e salve.

## Onde mexer
| Quero mudar... | Arquivo |
|---|---|
| Textos, projetos, links, WhatsApp, prints | `js/dados.js` (tudo está comentado) |
| Cores das duas versões | `css/site.css`, bloco **TEMAS** no topo |
| Tamanhos, espaços, layout | `css/site.css` |

## Versões
- `index.html` — **roxo + preto (versão escolhida)**. É a página que abre no endereço do site.
- `versoes/roxo-branco.html` — alternativa roxo + branco, guardada.
- `versoes/index-v1-terminal.html` e `versoes/index-v2-grafite.html` — versões antigas.

Todas as versões novas leem o mesmo `js/dados.js`, então os textos mudam em todas de uma vez.

## Pegar o trabalho no PC
O trabalho está na branch `ccr-549c4ecd-sfp28c` do GitHub (ainda não está na `main`, então o site publicado não mudou).
```
git fetch origin
git checkout ccr-549c4ecd-sfp28c
```

## Para ver no PC
Dê dois cliques em `index.html`. Se alguma imagem não aparecer, rode `python -m http.server` na pasta e abra `http://localhost:8000`.

## Pendências (rascunho)
- `whatsapp` em `js/dados.js` está vazio: sem número, o botão não aparece.
- Prints do CRM Flow, Radar de Leads e Art Cortes: coloque em `assets/` e preencha `imagem`.
- Conferir os textos do CRM Flow e do Radar de Leads (vieram do histórico das conversas).
- Confirmar com o Airton que pode aparecer no portfólio.

Versões antigas ficam em `versoes/`.
