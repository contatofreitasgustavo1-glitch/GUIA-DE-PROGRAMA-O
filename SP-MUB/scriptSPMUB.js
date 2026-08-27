document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.content');
  const main = document.querySelector('main');

  // Carrega o BD JSON de arquivo separado
  fetch('../BD.json')      // ajuste o caminho conforme sua estrutura de pastas
    .then(response => {
      if (!response.ok) {
        throw new Error('Não foi possível carregar o BD JSON');
      }
      return response.json();
    })
    .then(BD => {
      // 1) Escolher a praça desejada (Relogios-SP, Relogios-CPS etc.)
      const pracaNome = 'Relogios-SP';   // troque conforme a tela
      const praca = BD.praça.find(p => p.nome === pracaNome);

      if (!praca) {
        console.error(`Praça "${pracaNome}" não encontrada no BD.json`);
        return;
      }

      // --- Geração dinâmica de cards e formatos ---
      const formatosDivMap = new Map();

      praca.formatos.forEach((formato, index) => {
        // CARD
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.index = index;      // identifica o formato
        card.textContent = formato.nome; // nome do card vindo do BD

        nav.appendChild(card);

        // DIV do formato (retângulo central)
        const formatoDiv = document.createElement('div');
        formatoDiv.classList.add('formato');
        formatoDiv.dataset.index = index;

        // largura/altura numéricas vindas do BD
        const larguraOriginal = Number(formato.largura);
        const alturaOriginal = Number(formato.altura);

        // regra de escala simples para formatos grandes
        let escala;
        if (formato.nome == 'MRI') {
          escala = larguraOriginal >= 1000 || alturaOriginal >= 1000 ? 5 : 1;
        } else if (formato.nome == 'Cilíndrico') {
          escala = larguraOriginal >= 1000 || alturaOriginal >= 1000 ? 2 : 1;
        } else {
          escala = larguraOriginal >= 1000 || alturaOriginal >= 1000 ? 1 : 1;
        }

        formatoDiv.style.width = larguraOriginal / escala + 'px';
        formatoDiv.style.height = alturaOriginal / escala + 'px';

        // textos das medidas (sempre o valor real em px)
        const larguraP = document.createElement('p');
        larguraP.classList.add('largura');
        larguraP.textContent = larguraOriginal + 'px';

        const alturaP = document.createElement('p');
        alturaP.classList.add('altura');
        alturaP.textContent = alturaOriginal + 'px';

        formatoDiv.appendChild(larguraP);
        formatoDiv.appendChild(alturaP);

        const SpecNome = document.createElement('p');
        SpecNome.classList.add('SpecNome');
        SpecNome.textContent = formato.nome;

        // === NOVO BLOCO: infos técnicas ===
        const infoTecnica = document.createElement('div');
        infoTecnica.classList.add('info-tecnica');
        infoTecnica.dataset.index = index;      // <- importante


        const detalhes = document.createElement('p');
        detalhes.classList.add('detalhes');
        detalhes.innerHTML =
          'Peso máximo: ' + `<b>` + formato.peso_maximo + `</b>` + `<br>` +
          'FPS máximo: ' + `<b>` + formato.fps_maximo + `</b>` + `<br>` +
          'Codec IMG: ' + `<b>` + formato.codec_imagem + `</b>` + `<br>` +
          'Codec de vídeo: ' + `<b>` + formato.codec_video + `</b>`;

        const divisoria = document.createElement('div');
        divisoria.classList.add('divisoria');

        // agora a largura fica fora da divisoria, direto no formato
        formatoDiv.appendChild(larguraP);   // largura centralizada no topo
        divisoria.appendChild(alturaP);     // altura à esquerda
        divisoria.appendChild(detalhes);    // detalhes embaixo à direita
        divisoria.appendChild(SpecNome)
        formatoDiv.appendChild(divisoria);

        // adiciona formato e info como irmãos em <main>
        main.appendChild(formatoDiv);

        // guarda os dois no mapa
        formatosDivMap.set(index.toString(), {
          formatoDiv,
          infoTecnica
        });

        // inicialmente escondidos
        formatoDiv.style.display = 'none';
        infoTecnica.style.display = 'none';
      });


      // --- Toggle genérico dos cards ---
      const cards = document.querySelectorAll('.card');

      cards.forEach(card => {
        card.addEventListener('click', () => {
          const index = card.dataset.index;
          const { formatoDiv, infoTecnica } = formatosDivMap.get(index);
          const jaSelecionado = card.classList.contains('selecionado');

          // limpar seleção de todos
          cards.forEach(c => c.classList.remove('selecionado'));
          formatosDivMap.forEach(obj => {
            obj.formatoDiv.style.display = 'none';
            obj.infoTecnica.style.display = 'none';
          });

          // se não estava selecionado, seleciona e mostra
          if (!jaSelecionado) {
            card.classList.add('selecionado');
            formatoDiv.style.display = 'flex';
            infoTecnica.style.display = 'flex';
          }
        });
      });

      // opcional: já abrir o primeiro formato
      if (cards.length > 0) {
        cards[0].click();
      }
    })
    .catch(error => {
      console.error(error);
    });
});