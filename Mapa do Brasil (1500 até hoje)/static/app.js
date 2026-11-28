(async () => {
    'use strict';

    const elementos = {
        timelineList: document.getElementById('timelineList'),
        timelineSearch: document.getElementById('timelineSearch'),
        periodCount: document.getElementById('periodCount'),
        breadcrumbPeriod: document.getElementById('breadcrumbPeriod'),
        currentStep: document.getElementById('currentStep'),
        totalSteps: document.getElementById('totalSteps'),
        yearPill: document.getElementById('yearPill'),
        categoryLabel: document.getElementById('categoryLabel'),
        periodTitle: document.getElementById('periodTitle'),
        periodSubtitle: document.getElementById('periodSubtitle'),
        mapGrid: document.getElementById('mapGrid'),
        mapFootnote: document.getElementById('mapFootnote'),
        periodSummary: document.getElementById('periodSummary'),
        periodDetails: document.getElementById('periodDetails'),
        periodChanges: document.getElementById('periodChanges'),
        mapReading: document.getElementById('mapReading'),
        sourceList: document.getElementById('sourceList'),
        previousButton: document.getElementById('previousButton'),
        nextButton: document.getElementById('nextButton'),
        bottomPrevious: document.getElementById('bottomPrevious'),
        bottomNext: document.getElementById('bottomNext'),
        progressText: document.getElementById('progressText'),
        progressBar: document.getElementById('progressBar')
    };

    let periodos = [];
    let indiceAtual = 0;

    try {
        const resposta = await fetch('/data/periodos.json', { cache: 'no-store' });
        if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status}`);
        periodos = await resposta.json();
        if (!Array.isArray(periodos) || periodos.length === 0) {
            throw new Error('O arquivo JSON não contém períodos.');
        }
        periodos.sort((a, b) => (a.ordem || 9999) - (b.ordem || 9999));
    } catch (erro) {
        elementos.mapGrid.textContent = 'Não foi possível carregar a linha do tempo. Verifique se o arquivo data/periodos.json está presente e abra o programa por meio do app.py.';
        console.error('Falha ao carregar os dados históricos:', erro);
        return;
    }

    function criarElemento(tag, classe, texto) {
        const elemento = document.createElement(tag);
        if (classe) elemento.className = classe;
        if (texto !== undefined) elemento.textContent = texto;
        return elemento;
    }

    function linkSeguro(url) {
        try {
            const parsed = new URL(url, window.location.href);
            return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : '#';
        } catch (_erro) {
            return '#';
        }
    }

    function montarTimeline() {
        elementos.timelineList.replaceChildren();
        periodos.forEach((periodo, index) => {
            const botao = criarElemento('button', 'timeline-item');
            botao.type = 'button';
            botao.dataset.index = String(index);
            botao.append(criarElemento('span', 'timeline-marker'));
            const texto = criarElemento('span', 'timeline-copy');
            texto.append(
                criarElemento('strong', '', periodo.ano),
                criarElemento('span', '', periodo.titulo)
            );
            botao.append(texto, criarElemento('span', 'timeline-arrow', '›'));
            elementos.timelineList.append(botao);
        });
        elementos.totalSteps.textContent = String(periodos.length).padStart(2, '0');
        elementos.periodCount.textContent = `${periodos.length} etapas`;
    }

    function renderizarMapa(mapas) {
        elementos.mapGrid.replaceChildren();

        (mapas || []).forEach((mapa, index) => {
            const card = criarElemento('article', 'map-card');
            const header = criarElemento('div', 'map-card-header');
            header.append(
                criarElemento('h4', '', mapa.titulo || `Mapa ${index + 1}`),
                criarElemento('span', 'map-number', String(index + 1).padStart(2, '0'))
            );
            card.append(header);

            const canvas = criarElemento('div', mapa.tipo === 'pdf' ? 'map-canvas pdf-canvas' : 'map-canvas image-canvas');
            const sourceUrl = linkSeguro(mapa.url || '');

            if (mapa.tipo === 'pdf') {
                const frame = document.createElement('iframe');
                const page = Number.isInteger(mapa.pagina) && mapa.pagina > 0 ? mapa.pagina : 1;
                frame.src = `${sourceUrl}#page=${page}&zoom=page-fit`;
                frame.title = mapa.titulo || 'Documento cartográfico';
                frame.loading = 'lazy';
                frame.referrerPolicy = 'no-referrer';
                frame.setAttribute('allowfullscreen', 'true');
                canvas.append(frame);
            } else {
                const image = document.createElement('img');
                image.alt = mapa.titulo || 'Mapa histórico do Brasil';
                image.loading = 'lazy';
                image.referrerPolicy = mapa.referrerPolicy || 'no-referrer';

                // Tenta a imagem principal e, se o servidor estiver indisponível,
                // percorre as fontes alternativas informadas no periodos.json.
                const fontesImagem = [mapa.url, ...(Array.isArray(mapa.alternativas) ? mapa.alternativas : [])]
                    .map(linkSeguro)
                    .filter((url) => url !== '#');
                let tentativaImagem = 0;

                const mostrarFalhaImagem = () => {
                    const fallback = criarElemento('div', 'map-error');
                    fallback.append(
                        criarElemento('strong', '', 'Não foi possível carregar as imagens deste mapa.'),
                        criarElemento('span', '', 'Use o link da fonte histórica abaixo para consultar o documento original.')
                    );
                    canvas.replaceChildren(fallback);
                };

                image.addEventListener('error', () => {
                    if (tentativaImagem < fontesImagem.length) {
                        image.src = fontesImagem[tentativaImagem++];
                    } else {
                        mostrarFalhaImagem();
                    }
                });
                canvas.append(image);
                if (fontesImagem.length) {
                    image.src = fontesImagem[tentativaImagem++];
                } else {
                    mostrarFalhaImagem();
                }
            }
            card.append(canvas);

            const footer = criarElemento('div', 'map-card-footer');
            footer.append(criarElemento('p', 'map-credit', mapa.credito || 'Fonte histórica indicada no acervo de origem.'));
            const sourceLink = criarElemento('a', 'source-open-link', mapa.tipo === 'pdf' ? 'Abrir documento original ↗' : 'Abrir imagem original ↗');
            sourceLink.href = linkSeguro(mapa.fonte || mapa.url || '');
            sourceLink.target = '_blank';
            sourceLink.rel = 'noopener noreferrer';
            footer.append(sourceLink);
            card.append(footer);
            elementos.mapGrid.append(card);
        });
    }

    function renderizarDetalhes(lista) {
        elementos.periodDetails.replaceChildren();
        (lista || []).forEach((texto) => {
            const paragrafo = criarElemento('p', 'detail-paragraph');
            paragrafo.append(
                criarElemento('span', 'detail-marker', '✦'),
                criarElemento('span', '', texto)
            );
            elementos.periodDetails.append(paragrafo);
        });
    }

    function renderizarMudancas(lista) {
        elementos.periodChanges.replaceChildren();
        (lista || []).forEach((texto) => {
            const item = criarElemento('li');
            item.append(
                criarElemento('span', 'change-check', '✓'),
                criarElemento('span', '', texto)
            );
            elementos.periodChanges.append(item);
        });
    }

    function renderizarFontes(lista) {
        elementos.sourceList.replaceChildren();
        (lista || []).forEach((fonte) => {
            const link = criarElemento('a', 'source-chip');
            link.href = linkSeguro(fonte.url || '');
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.append(
                criarElemento('span', 'source-dot', '↗'),
                criarElemento('span', '', fonte.nome || 'Consultar fonte')
            );
            elementos.sourceList.append(link);
        });
    }

    function atualizarTimeline() {
        const busca = elementos.timelineSearch.value.trim().toLocaleLowerCase('pt-BR');
        let visiveis = 0;

        elementos.timelineList.querySelectorAll('.timeline-item').forEach((botao, index) => {
            const periodo = periodos[index];
            const alvo = `${periodo.ano} ${periodo.titulo} ${periodo.subtitulo} ${periodo.categoria}`.toLocaleLowerCase('pt-BR');
            const corresponde = !busca || alvo.includes(busca);
            botao.hidden = !corresponde;
            if (corresponde) visiveis += 1;
            botao.classList.toggle('active', index === indiceAtual);
            botao.setAttribute('aria-current', index === indiceAtual ? 'step' : 'false');
        });

        elementos.periodCount.textContent = `${visiveis} ${visiveis === 1 ? 'etapa' : 'etapas'}`;
    }

    function selecionarPeriodo(indice) {
        if (!periodos.length) return;
        indiceAtual = Math.max(0, Math.min(indice, periodos.length - 1));
        const periodo = periodos[indiceAtual];
        const numero = String(indiceAtual + 1).padStart(2, '0');

        elementos.breadcrumbPeriod.textContent = periodo.ano;
        elementos.currentStep.textContent = numero;
        elementos.yearPill.textContent = periodo.ano;
        elementos.categoryLabel.textContent = periodo.categoria;
        elementos.periodTitle.textContent = periodo.titulo;
        elementos.periodSubtitle.textContent = periodo.subtitulo;
        elementos.periodSummary.textContent = periodo.resumo;
        elementos.mapReading.textContent = periodo.leitura;
        elementos.mapFootnote.textContent = 'Os mapas são carregados diretamente dos acervos e instituições indicados. É necessária conexão com a internet para visualizar os documentos externos.';

        renderizarMapa(periodo.mapas || []);
        renderizarDetalhes(periodo.detalhes || []);
        renderizarMudancas(periodo.mudancas || []);
        renderizarFontes(periodo.fontes || []);
        atualizarTimeline();

        const progresso = ((indiceAtual + 1) / periodos.length) * 100;
        elementos.progressBar.style.width = `${progresso}%`;
        elementos.progressText.textContent = `${indiceAtual + 1} de ${periodos.length} períodos`;
        elementos.previousButton.disabled = indiceAtual === 0;
        elementos.bottomPrevious.disabled = indiceAtual === 0;
        elementos.nextButton.disabled = indiceAtual === periodos.length - 1;
        elementos.bottomNext.disabled = indiceAtual === periodos.length - 1;

        const botaoAtivo = elementos.timelineList.querySelector(`.timeline-item[data-index="${indiceAtual}"]`);
        if (botaoAtivo && !botaoAtivo.hidden) botaoAtivo.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    elementos.timelineList.addEventListener('click', (evento) => {
        const botao = evento.target.closest('.timeline-item');
        if (!botao) return;
        selecionarPeriodo(Number(botao.dataset.index));
    });

    elementos.timelineSearch.addEventListener('input', atualizarTimeline);
    elementos.previousButton.addEventListener('click', () => selecionarPeriodo(indiceAtual - 1));
    elementos.bottomPrevious.addEventListener('click', () => selecionarPeriodo(indiceAtual - 1));
    elementos.nextButton.addEventListener('click', () => selecionarPeriodo(indiceAtual + 1));
    elementos.bottomNext.addEventListener('click', () => selecionarPeriodo(indiceAtual + 1));

    document.addEventListener('keydown', (evento) => {
        const tag = document.activeElement && document.activeElement.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        if (evento.key === 'ArrowLeft') selecionarPeriodo(indiceAtual - 1);
        if (evento.key === 'ArrowRight') selecionarPeriodo(indiceAtual + 1);
    });

    montarTimeline();
    selecionarPeriodo(0);
})();
