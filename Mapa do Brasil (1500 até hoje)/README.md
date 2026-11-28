# Brasil em Transformação — mapas históricos de 1500 ao presente

Aplicação local feita em Python, HTML, CSS e JavaScript. Ao executar `app.py`, o programa inicia um pequeno servidor local usando apenas bibliotecas que já acompanham o Python e abre o navegador automaticamente em `http://127.0.0.1:5000`.

## O que o programa apresenta

- Linha do tempo com 18 etapas, de 1500 à configuração atual.
- Mapas históricos e documentos cartográficos incorporados na própria página.
- Explicações de contexto, alterações territoriais e orientação para interpretar cada mapa.
- Navegação por botões, busca por ano/tema e teclas de seta esquerda/direita.
- Fontes institucionais e acervos de origem indicados em cada etapa.

## Requisitos

- Python 3.10 ou mais recente.
- Conexão com a internet para carregar imagens e PDFs dos acervos externos.
- Não é necessário instalar Flask, bibliotecas geográficas ou qualquer outro pacote Python.

## Como executar no Windows

1. Extraia a pasta `brasil_1500_hoje` para um local de sua preferência.
2. Abra a pasta extraída.
3. Dê dois cliques em `executar.bat`.
4. O navegador abrirá automaticamente com a linha do tempo histórica.
5. Para encerrar o programa, volte à janela preta do terminal e pressione `Ctrl+C`.

Também é possível iniciar pelo Prompt de Comando:

```bat
py app.py
```

Caso o navegador não abra automaticamente, acesse manualmente `http://127.0.0.1:5000`.

## Observações cartográficas importantes

- Em 1500 não existia um Estado brasileiro independente com fronteiras nacionais. O mapa desse período é uma carta náutica e o mapa de Tordesilhas representa uma reivindicação diplomática, não a ocupação efetiva do território.
- Os mapas coloniais mostram capitanias, rotas ou áreas de reivindicação. Essas divisões não equivalem aos estados atuais.
- Para 1872–2010, o programa utiliza páginas da publicação oficial do IBGE **Evolução da divisão territorial do Brasil (1872–2010)**. O número de página é indicado no próprio visualizador; o botão abaixo de cada mapa abre o documento original.
- Para a situação atual, o programa utiliza o Mapa Político do IBGE, edição 2023. A página institucional do IBGE deve ser consultada para eventuais edições posteriores.
- É necessária conexão com a internet porque as imagens e os PDFs permanecem hospedados nos acervos e instituições de origem. O programa não baixa nem redistribui esses documentos.

## Estrutura dos arquivos

```text
brasil_1500_hoje/
├── app.py
├── executar.bat
├── index.html
├── requirements.txt
├── README.md
├── data/
│   └── periodos.json
└── static/
    ├── app.js
    └── style.css
```

## Principais referências

- IBGE — Evolução da Divisão Territorial do Brasil (1872–2010): https://www.ibge.gov.br/geociencias/organizacao-do-territorio/estrutura-territorial/15771-evolucao-da-divisao-territorial-do-brasil.html
- IBGE — Mapas Políticos (edição 2023): https://www.ibge.gov.br/geociencias/cartas-e-mapas/mapas-de-referencia/15816-politico.html
- Atlas Histórico do Brasil — FGV: https://atlas.fgv.br/
- FUNAG — Alexandre de Gusmão e o Tratado de Madri: https://www.gov.br/funag/pt-br/chdd/historia-diplomatica/personalidades-historicas/quem-foi-alexandre-de-gusmao
