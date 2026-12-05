# Biblioteca de prompts

Troque o que estiver entre [colchetes].

## 2. Briefing que a IA entende (Hora 1) — Prompt: resumo do briefing

```
Você é um estrategista de marca. Abaixo estão as respostas de briefing de um cliente.

1. Resuma em até 10 linhas: o negócio, o público, o problema que resolve, os valores e o que o cliente não quer.
2. Liste o que está vago, contraditório ou ausente. Para cada item, escreva uma pergunta curta que eu possa fazer ao cliente.
3. Não invente informações. Se algo não foi dito, escreva "não informado".

Respostas do cliente:
[COLE AQUI]
```

## 3. Estratégia da marca (Hora 2) — Prompt: estratégia

```
Com base no briefing resumido abaixo, proponha 3 direções estratégicas para a marca.
Para cada direção, entregue:
- Posicionamento em 1 frase
- 3 adjetivos de personalidade
- Tom de voz: 3 características e 3 coisas que a marca nunca diria
- Território visual em 2 linhas (sensação, não detalhes técnicos)

As 3 direções devem ser realmente diferentes entre si.

Briefing:
[COLE O RESUMO]
```

## 4. Nome, símbolo e logo (Hora 3) — Prompt: conceitos de logo

```
A marca é [NOME], com posicionamento "[POSICIONAMENTO]" e personalidade [ADJETIVOS].

Proponha 8 conceitos de símbolo/logotipo. Para cada um:
- A ideia por trás (metáfora ou significado)
- Descrição da forma em palavras (sem referenciar logos existentes)
- Um risco: onde esse conceito pode dar errado

Evite clichês do setor. Diga quais 3 você apostaria e por quê.
```

## 5. Cores, tipografia e sistema visual (Hora 4) — Prompt: paleta e tipografia

```
Marca: [NOME]. Personalidade: [ADJETIVOS]. Território visual: [TERRITÓRIO].

Proponha 3 paletas (principal, apoio, 2 neutros, destaque) com códigos hexadecimais e a lógica de cada uma.
Sugira para cada paleta um par de fontes (títulos + texto) disponíveis gratuitamente com licença comercial, e explique o contraste entre as duas.
Aponte onde cada paleta pode falhar em acessibilidade.
```

## 6. Posts e peças de apoio (Hora 5) — Prompt: pautas

```
Marca: [NOME]. Tom de voz: [TOM]. Público: [PÚBLICO].

Dê 10 ideias de posts de apresentação da marca. Para cada ideia: título do post, texto curto para a arte (máx. 12 palavras) e legenda de até 4 linhas no tom de voz da marca. Evite frases genéricas e promessas exageradas.
```

## 7. Landing page: estrutura e copy (Horas 6 e 7) — Prompt: estrutura e copy

```
Escreva a copy de uma landing page para [NEGÓCIO], público [PÚBLICO], ação principal [AÇÃO].
Use esta estrutura: topo, problema, solução em 3 passos, o que está incluso, prova, quem somos, 5 perguntas frequentes, botão final.

Regras:
- Tom de voz: [TOM]
- Frases curtas, sem jargão e sem promessas que o negócio não possa cumprir
- Onde faltar informação real (depoimento, número, foto), escreva [PREENCHER] em vez de inventar
```

## 8. Construir e publicar (Hora 8) — Prompt: página em HTML

```
Gere uma landing page em um único arquivo HTML com CSS embutido, mobile first, usando esta copy: [COLE A COPY].
Use estas cores e fontes: [PALETA E FONTES].
Requisitos: botão principal fixo no celular, seções separadas, texto com bom contraste, imagens com texto alternativo e nenhuma biblioteca externa além das fontes.
```
