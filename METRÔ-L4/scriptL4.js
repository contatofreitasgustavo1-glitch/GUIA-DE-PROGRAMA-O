document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.content');
  const main = document.querySelector('main');

  fetch('../BD.json')
    .then(response => {
      if (!response.ok) {
        throw new Error('Não foi possível carregar o BD JSON');
      }
      return response.json();
    })
    .then(BD => {
      const pracaNome = 'Metro-L4';
      const praca = BD.praça.find(p => p.nome === pracaNome);

      if (!praca) {
        console.error(`Praça "${pracaNome}" não encontrada no BD.json`);
        return;
      }

      const formatosDivMap = new Map();

      const gruposLogicos = {
        'FariaLima': ['Ribbon - Faria Lima', 'Colunas - Faria Lima'],
      };

      // cria o alerta uma vez e deixa no main
      const alertSync = document.createElement('div');
      alertSync.id = 'alert-sync';
      alertSync.classList.add('alert-sync');
      alertSync.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 50 50" style="fill:#000;">
          <path d="M 25 5 C 13.964844 5 5 13.964844 5 25 C 4.996094 25.359375 5.183594 25.695313 5.496094 25.878906 C 5.808594 26.058594 6.191406 26.058594 6.503906 25.878906 C 6.816406 25.695313 7.003906 25.359375 7 25 C 7 15.046875 15.046875 7 25 7 C 31.246094 7 36.726563 10.179688 39.957031 15 L 33 15 C 32.640625 14.996094 32.304688 15.183594 32.121094 15.496094 C 31.941406 15.808594 31.941406 16.191406 32.121094 16.503906 C 32.304688 16.816406 32.640625 17.003906 33 17 L 43 17 L 43 7 C 43.003906 6.730469 42.898438 6.46875 42.707031 6.277344 C 42.515625 6.085938 42.253906 5.980469 41.984375 5.984375 C 41.433594 5.996094 40.992188 6.449219 41 7 L 41 13.011719 C 37.347656 8.148438 31.539063 5 25 5 Z M 43.984375 23.984375 C 43.433594 23.996094 42.992188 24.449219 43 25 C 43 34.953125 34.953125 43 25 43 C 18.753906 43 13.269531 39.820313 10.042969 35 L 17 35 C 17.359375 35.007813 17.695313 34.816406 17.878906 34.507813 C 18.058594 34.195313 18.058594 33.808594 17.878906 33.496094 C 17.695313 33.1875 17.359375 32.996094 17 33 L 8.445313 33 C 8.316406 32.976563 8.1875 32.976563 8.058594 33 L 7 33 L 7 43 C 6.996094 43.359375 7.183594 43.695313 7.496094 43.878906 C 7.808594 44.058594 8.191406 44.058594 8.503906 43.878906 C 8.816406 43.695313 9.003906 43.359375 9 43 L 9 36.984375 C 12.648438 41.847656 18.460938 45 25 45 C 36.035156 45 45 36.035156 45 25 C 45.003906 24.730469 44.898438 24.46875 44.707031 24.277344 C 44.515625 24.085938 44.253906 23.980469 43.984375 23.984375 Z"></path>
        </svg>
        <span>SINCRONISMO OBRIGATÓRIO!</span>
      `;
      alertSync.style.display = 'none';
      main.appendChild(alertSync);

      // criar cards e formatos
      praca.formatos.forEach((formato, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.index = index;
        card.textContent = formato.nome;
        nav.appendChild(card);

        const formatoDiv = document.createElement('div');
        formatoDiv.classList.add('formato');
        formatoDiv.dataset.index = index;

        const larguraOriginal = Number(formato.largura);
        const alturaOriginal = Number(formato.altura);

        let escala;
        if (formato.nome == 'Colunas - Faria Lima' || formato.nome == 'Ribbon - Faria Lima' ){
        escala = larguraOriginal >= 1000 || alturaOriginal >= 1000 ? 4.5 : 1;
         }else if(formato.nome == '1080x288'){
        escala = larguraOriginal >= 1000 || alturaOriginal >= 1000 ? 1 : 1;
         }else if(formato.nome == '1152x360'){
        escala = larguraOriginal >= 1000 || alturaOriginal >= 1000 ? 1.8 : 1;
         }else if(formato.nome == '1080x576'){
        escala = larguraOriginal >= 1000 || alturaOriginal >= 1000 ? 1.8 : 1;
         }else if(formato.nome == 'Corner - LUZ'){
        escala = larguraOriginal >= 1000 || alturaOriginal >= 1000 ? 3 : 1;
         }else{
        escala = larguraOriginal >= 1000 || alturaOriginal >= 1000 ? 2.5 : 1;
         }
        formatoDiv.style.width = larguraOriginal / escala + 'px';
        formatoDiv.style.height = alturaOriginal / escala + 'px';

        const larguraP = document.createElement('p');
        larguraP.classList.add('largura');
        larguraP.textContent = larguraOriginal + 'px';

        const alturaP = document.createElement('p');
        alturaP.classList.add('altura');
        alturaP.textContent = alturaOriginal + 'px';

         const SpecNome = document.createElement('p');
        SpecNome.classList.add('SpecNome');
        SpecNome.textContent = formato.nome;

         const detalhes = document.createElement('p');
         detalhes.classList.add('detalhes');
         detalhes.innerHTML = 
        'Peso máximo: ' + `<b>` + formato.peso_maximo + `</b>` + `<br>` +
        'FPS máximo: '+ `<b>` + formato.fps_maximo+ `</b>` + `<br>` +
        'Codec IMG: ' +`<b>`+ formato.codec_imagem+`</b>`+ `<br>` +
        'Codec de vídeo: ' + `<b>` + formato.codec_video + `</b>`;

        const divisoria = document.createElement('div');
        divisoria.classList.add('divisoria');

        // agora a largura fica fora da divisoria, direto no formato
        formatoDiv.appendChild(larguraP);   // largura centralizada no topo
        divisoria.appendChild(alturaP);     // altura à esquerda
        divisoria.appendChild(detalhes);    // detalhes embaixo à direita
        divisoria.appendChild(SpecNome)
        formatoDiv.appendChild(divisoria);
        main.appendChild(formatoDiv);

        formatosDivMap.set(index.toString(), {
          div: formatoDiv,
          dados: formato,
        });
      });

      const cards = document.querySelectorAll('.card');

      cards.forEach(card => {
        card.addEventListener('click', () => {
          const index = card.dataset.index;
          const entry = formatosDivMap.get(index);
          if (!entry) return;

          const formatoDados = entry.dados;
          const formatoDiv = entry.div;
          const jaSelecionado = card.classList.contains('selecionado');

          // 1) SEMPRE limpar tudo ao clicar
          cards.forEach(c => c.classList.remove('selecionado'));
          formatosDivMap.forEach(obj => obj.div.style.display = 'none');

          // esconde o alerta SEMPRE
          alertSync.style.display = 'none';

          if (!jaSelecionado) {
            const nome = formatoDados.nome;

            // ver se faz parte de algum grupo lógico
            const grupoLogicoChave = Object.keys(gruposLogicos).find(chave =>
              gruposLogicos[chave].includes(nome)
            );

            if (grupoLogicoChave) {
              const nomesDoGrupo = gruposLogicos[grupoLogicoChave];

              // selecionar todos os cards do grupo
              cards.forEach(c => {
                const idx = c.dataset.index;
                const dados = formatosDivMap.get(idx).dados;
                if (nomesDoGrupo.includes(dados.nome)) {
                  c.classList.add('selecionado');
                }
              });

              // obter divs do grupo
              const divsGrupo = [];
              formatosDivMap.forEach(obj => {
                if (nomesDoGrupo.includes(obj.dados.nome)) {
                  divsGrupo.push(obj.div);
                }
              });

              if (divsGrupo.length === 2) {
                const [div1, div2] = divsGrupo;

                div1.style.display = 'flex';
                div2.style.display = 'flex';

                // ordem: div1, alerta, div2
                main.appendChild(div1);
                main.appendChild(alertSync);
                main.appendChild(div2);

                const precisaSync = praca.formatos.some(f =>
                  nomesDoGrupo.includes(f.nome) &&
                  typeof f.obs2 === 'string' &&
                  f.obs2.toLowerCase().includes('sincronismo obrigatório')
                );

                if (precisaSync) {
                  alertSync.style.display = 'flex';
                }
              } else {
                // fallback: só o formato clicado
                card.classList.add('selecionado');
                formatoDiv.style.display = 'flex';
              }
            } else {
              // formato isolado
              card.classList.add('selecionado');
              formatoDiv.style.display = 'flex';

              const precisaSync =
                typeof formatoDados.obs2 === 'string' &&
                formatoDados.obs2.toLowerCase().includes('sincronismo obrigatório');

              if (precisaSync) {
                alertSync.style.display = 'flex';
                // alerta logo abaixo do formato
                main.insertBefore(alertSync, formatoDiv.nextSibling);
              }
            }
          }
        });
      });

      if (cards.length > 0) {
        cards[0].click();
      }
    })
    .catch(error => {
      console.error(error);
    });
});