(() => {
  'use strict';
  // Source: lucasfrmg25-del/fraud-detection-ml, fraud_predictions.csv. Pairs of [score, label].
  const sampleScores = [
    [0.19192375010949564, 1],
    [0.9389223957538763, 0],
    [0.005995351780032617, 0],
    [0.04211126309046301, 0],
    [0.018148344833562865, 0],
    [0.01259537460588623, 0],
    [0.042120698769833285, 0],
    [0.057395523185386925, 0],
    [0.037155638242199446, 0],
    [0.056556006502745865, 0],
    [0.03224721821412456, 0],
    [0.00030755662885643026, 0],
    [0.04093893925231217, 0],
    [0.005321345647396261, 0],
    [0.03367465090724784, 0],
    [0.00033550463810070333, 0],
    [0.0574760660939146, 0],
    [0.29579946201114693, 0],
    [0.006611730086663518, 0],
    [0.0037885847203002606, 0],
    [0.00041656474019745706, 0],
    [0.004950804670698611, 0],
    [0.007993859455719685, 0],
    [0.03944113426688166, 0],
    [0.0009865829266251394, 0],
    [0.0375645547118655, 0],
    [0.04199309289870395, 0],
    [0.04204122146562951, 0],
    [0.0026530995054827853, 0],
    [0.02198336034890246, 0],
    [0.04209273809654385, 0],
    [0.05898713231818361, 0],
    [0.0028064966018222846, 0],
    [0.041832103906151254, 0],
    [0.003975118014794837, 0],
    [0.04141400265471329, 0],
    [0.006646528408852182, 0],
    [0.0006365797333468816, 0],
    [0.00187411068884462, 0],
    [0.005982009410637122, 0],
    [0.03115279748296108, 0],
    [0.03872011702110301, 0],
    [0.04160393872340763, 0],
    [0.04144518109073028, 0],
    [0.01152806530797168, 0],
    [0.0387187570807931, 0],
    [0.029002792351676746, 0],
    [0.05611485013663635, 0],
    [0.0034431335538054643, 0],
    [0.01366539611023916, 0],
  ];
  // Source: lucasfrmg25-del/Automa-o-de-Extrato-de-Boletos, boletos_ficticios.csv.
  // Only the fictional client number, bill ID, due date, cents and status are included.
  const invoices = [
    [1, 'B0001', '29/07/2026', 11556, 'Pago'],
    [1, 'B0002', '06/11/2026', 69196, 'Em aberto'],
    [1, 'B0003', '20/09/2026', 41579, 'Vencido'],
    [1, 'B0004', '05/10/2026', 199161, 'Pago'],
    [1, 'B0005', '23/11/2026', 27790, 'Em aberto'],
    [2, 'B0006', '04/08/2026', 13331, 'Pago'],
    [2, 'B0007', '21/10/2026', 29561, 'Em aberto'],
    [2, 'B0008', '21/09/2026', 65990, 'Vencido'],
    [2, 'B0009', '15/08/2026', 11956, 'Pago'],
    [2, 'B0010', '24/11/2026', 57124, 'Em aberto'],
    [2, 'B0011', '27/07/2026', 188848, 'Vencido'],
    [2, 'B0012', '10/08/2026', 62787, 'Pago'],
    [3, 'B0013', '22/08/2026', 77926, 'Pago'],
    [3, 'B0014', '20/10/2026', 203916, 'Em aberto'],
    [3, 'B0015', '28/09/2026', 188013, 'Vencido'],
    [3, 'B0016', '25/08/2026', 77842, 'Pago'],
    [3, 'B0017', '29/10/2026', 61443, 'Em aberto'],
    [3, 'B0018', '05/09/2026', 31793, 'Vencido'],
    [3, 'B0019', '07/10/2026', 30353, 'Pago'],
    [3, 'B0020', '11/11/2026', 227165, 'Em aberto'],
    [4, 'B0021', '04/09/2026', 74342, 'Pago'],
    [4, 'B0022', '22/10/2026', 196294, 'Em aberto'],
    [4, 'B0023', '21/08/2026', 145568, 'Vencido'],
    [4, 'B0024', '03/10/2026', 25656, 'Pago'],
    [4, 'B0025', '24/11/2026', 81854, 'Em aberto'],
    [4, 'B0026', '30/07/2026', 167141, 'Vencido'],
    [4, 'B0027', '02/09/2026', 55407, 'Pago'],
    [4, 'B0028', '24/10/2026', 17012, 'Em aberto'],
    [4, 'B0029', '26/07/2026', 64742, 'Vencido'],
    [5, 'B0030', '11/09/2026', 229216, 'Pago'],
    [5, 'B0031', '03/11/2026', 232143, 'Em aberto'],
    [5, 'B0032', '06/10/2026', 104647, 'Vencido'],
    [5, 'B0033', '13/09/2026', 171640, 'Pago'],
    [5, 'B0034', '12/11/2026', 47638, 'Em aberto'],
    [5, 'B0035', '01/09/2026', 98132, 'Vencido'],
    [5, 'B0036', '22/09/2026', 74986, 'Pago'],
    [5, 'B0037', '03/12/2026', 184187, 'Em aberto'],
    [5, 'B0038', '28/07/2026', 23717, 'Vencido'],
    [5, 'B0039', '02/08/2026', 49862, 'Pago'],
    [6, 'B0040', '11/08/2026', 47834, 'Pago'],
    [6, 'B0041', '18/11/2026', 104471, 'Em aberto'],
    [6, 'B0042', '14/09/2026', 247585, 'Vencido'],
    [6, 'B0043', '29/07/2026', 62570, 'Pago'],
    [6, 'B0044', '02/12/2026', 90008, 'Em aberto'],
    [6, 'B0045', '11/10/2026', 65043, 'Vencido'],
    [6, 'B0046', '14/10/2026', 110162, 'Pago'],
    [6, 'B0047', '06/11/2026', 22350, 'Em aberto'],
    [6, 'B0048', '21/09/2026', 244373, 'Vencido'],
    [6, 'B0049', '07/08/2026', 60738, 'Pago'],
    [7, 'B0050', '27/07/2026', 108712, 'Pago'],
    [7, 'B0051', '30/11/2026', 125285, 'Em aberto'],
    [7, 'B0052', '30/09/2026', 74436, 'Vencido'],
    [7, 'B0053', '01/10/2026', 200294, 'Pago'],
    [7, 'B0054', '24/11/2026', 146289, 'Em aberto'],
    [7, 'B0055', '15/09/2026', 200825, 'Vencido'],
    [7, 'B0056', '05/08/2026', 240358, 'Pago'],
    [7, 'B0057', '26/11/2026', 109700, 'Em aberto'],
    [7, 'B0058', '02/09/2026', 62493, 'Vencido'],
    [7, 'B0059', '01/10/2026', 134372, 'Pago'],
    [7, 'B0060', '25/10/2026', 203123, 'Em aberto'],
    [8, 'B0061', '12/10/2026', 45066, 'Pago'],
    [8, 'B0062', '29/11/2026', 46938, 'Em aberto'],
    [8, 'B0063', '23/07/2026', 115666, 'Vencido'],
    [8, 'B0064', '03/08/2026', 105864, 'Pago'],
    [8, 'B0065', '13/11/2026', 161208, 'Em aberto'],
    [8, 'B0066', '20/08/2026', 143704, 'Vencido'],
    [8, 'B0067', '16/09/2026', 230648, 'Pago'],
    [8, 'B0068', '20/10/2026', 183332, 'Em aberto'],
    [8, 'B0069', '04/10/2026', 183706, 'Vencido'],
    [8, 'B0070', '11/08/2026', 206483, 'Pago'],
    [8, 'B0071', '30/11/2026', 94174, 'Em aberto'],
    [8, 'B0072', '04/10/2026', 81939, 'Vencido'],
    [9, 'B0073', '24/08/2026', 123940, 'Pago'],
    [9, 'B0074', '20/10/2026', 194292, 'Em aberto'],
    [9, 'B0075', '15/09/2026', 136225, 'Vencido'],
    [9, 'B0076', '26/09/2026', 244239, 'Pago'],
    [9, 'B0077', '26/10/2026', 233201, 'Em aberto'],
    [9, 'B0078', '30/07/2026', 83235, 'Vencido'],
    [9, 'B0079', '29/07/2026', 164637, 'Pago'],
    [9, 'B0080', '01/11/2026', 45065, 'Em aberto'],
    [9, 'B0081', '01/09/2026', 204887, 'Vencido'],
    [9, 'B0082', '28/09/2026', 209112, 'Pago'],
    [9, 'B0083', '22/11/2026', 245777, 'Em aberto'],
    [9, 'B0084', '18/10/2026', 162009, 'Vencido'],
    [9, 'B0085', '07/09/2026', 10105, 'Pago'],
    [10, 'B0086', '04/10/2026', 235351, 'Pago'],
    [10, 'B0087', '08/11/2026', 67770, 'Em aberto'],
    [10, 'B0088', '11/10/2026', 68143, 'Vencido'],
    [10, 'B0089', '07/08/2026', 27453, 'Pago'],
    [10, 'B0090', '20/11/2026', 218915, 'Em aberto'],
    [10, 'B0091', '10/10/2026', 204387, 'Vencido'],
    [10, 'B0092', '11/08/2026', 38657, 'Pago'],
    [10, 'B0093', '01/12/2026', 129592, 'Em aberto'],
    [10, 'B0094', '09/08/2026', 48287, 'Vencido'],
    [10, 'B0095', '15/09/2026', 233703, 'Pago'],
    [10, 'B0096', '27/11/2026', 115923, 'Em aberto'],
    [10, 'B0097', '21/09/2026', 248509, 'Vencido'],
    [10, 'B0098', '10/08/2026', 191895, 'Pago'],
    [10, 'B0099', '08/11/2026', 109593, 'Em aberto'],
    [10, 'B0100', '25/07/2026', 175361, 'Vencido'],
  ];
  // Aggregated synthetic training records. Each row is a group of 20 Pix.
  // [intercept, new device, new payee, unusual time]. The five case
  // transactions below and their labels never participate in the fit.
  const training = [1, 4, 6, 11, 7, 12, 16, 19].map((count, i) => ({
    x: [1, i >> 2, (i >> 1) & 1, i & 1],
    rate: count / 20,
  }));
  const weights = [0, 0, 0, 0];
  const predict = (x) => 1 / (1 + Math.exp(-weights.reduce((logit, w, i) => logit + w * x[i], 0)));
  // Full-batch gradient descent on the mean cross-entropy, with equal group sizes.
  for (let iteration = 0; iteration < 700; iteration++) {
    const errors = training.map((row) => predict(row.x) - row.rate);
    weights.forEach((w, j) => {
      const grad = errors.reduce((sum, error, i) => sum + error * training[i].x[j], 0) / training.length;
      weights[j] = w - 0.95 * grad;
    });
  }
  const score = ({ device, payee, odd }) => Math.round(100 * predict([1, +device, +payee, +odd]));

  // A small fictional dataset. Truth labels are used only for the retrospective.
  const transactions = [
    { id: 148, amount: 4500, device: false, payee: false, odd: false, fraud: false },
    { id: 149, amount: 12000, device: true, payee: true, odd: true, fraud: true },
    { id: 151, amount: 24000, device: false, payee: true, odd: true, fraud: false },
    { id: 150, amount: 35000, device: true, payee: true, odd: false, fraud: true },
    { id: 152, amount: 45000, device: false, payee: false, odd: true, fraud: false },
  ].map((p) => ({ ...p, risk: score(p) }));
  const sum = (rows) => rows.reduce((s, p) => s + p.amount, 0);
  const money = (n) => 'R$ ' + n.toLocaleString('pt-BR');
  const chosen = (mode, limit) => transactions.filter((p) => p[mode] > limit).map((p) => p.id);
  const frauds = transactions.filter((p) => p.fraud);
  function evaluate(ids) {
    const rows = transactions.filter((p) => ids.includes(p.id));
    const hits = rows.filter((p) => p.fraud);
    const missed = frauds.filter((p) => !ids.includes(p.id));
    const falsePositives = rows.filter((p) => !p.fraud);
    return { hits, missed, falsePositives, rows, exposure: sum(hits), total: sum(rows) };
  }
  const lab = document.getElementById('laboratorio');
  const dlg = document.getElementById('lab-modal');
  const body = dlg.querySelector('#lab-body');
  const find = (q) => body.querySelector(q);
  const list = (q) => [...body.querySelectorAll(q)];
  const put = (id, v) => (find('#' + id).textContent = v);
  const integer = (v) => v.toLocaleString('pt-BR');
  const pct = (x) => `${Number((100 * x).toFixed(2)).toLocaleString('pt-BR')}%`;
  const cash = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const art = (key) => {
    let g = '';
    const dot = (x, y, r, c = '#d1fa45') =>
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}"/>`;
    const line = (x, y, a, b, o = 1, c = '#d1fa45') =>
      `<path d="M${x} ${y} L${a} ${b}" stroke="${c}" opacity="${o}"/>`;
    const { sin, cos, exp } = Math;
    switch (key) {
      case 'triagem':
        for (let j = 0; j < 7; j++)
          for (let i = 0; i < 48; i++)
            g += dot(
              i * 4,
              46 + sin(i * 0.14 + j * 0.29) * cos(i * 0.081) * 34,
              1.29,
              j === 3 ? '#f9ffda' : j % 2 ? '#81963c' : '#d1fa45',
            );
        break;
      case 'threshold':
        for (let i = 0; i < 38; i++) {
          const x = i * 5,
            h = 64 / (1 + exp((i - 18) / 4));
          g += `<rect x="${x}" y="${80 - h}" width="3.5" height="${h + 2}" fill="${h > 32 ? '#d1fa45' : '#697747'}"/>`;
        }
        g += line(0, 47, 180, 47, 1, 'white');
        break;
      case 'canais':
        for (let i = 0; i < 5; i++)
          g += `<circle cx="91" cy="50" r="${15 + 9 * i}" fill="none" stroke="${i % 2 ? '#81984a' : '#d1fa45'}" stroke-width="5" stroke-dasharray="${50 + i * 32} 500" transform="rotate(${i * 40 + 105} 91 50)"/>`;
        break;
      case 'boletos':
        for (let i = -4; i < 42; i++)
          g += `<rect x="${i * 5}" y="10" width="${i % 3 ? 1.5 : 3.6}" height="75" fill="${i % 4 ? '#d1fa45' : '#f0ffad'}" transform="rotate(-19 90 45)"/>`;
        break;
      case 'score':
        for (let j = 0; j < 5; j++)
          for (let i = 0; i < 8; i++) {
            const x = i * 27,
              y = j * 20 + 6;
            g +=
              line(x, y, x + 27, y + (i % 2 ? -20 : 20), 0.43) +
              line(x, y, x + 27, y, 0.31) +
              dot(x, y, (i + j) % 4 ? 2.4 : 5);
          }
        break;
      case 'classes':
        for (let i = 0; i < 30; i++)
          for (let j = 0; j < 12; j++)
            g += dot(
              4 + i * 6,
              8 + j * 7,
              (i + j) % 7 === 0 ? 2.9 : 2.05,
              cos(i / 8) + sin(j / 4) > 0.66 ? '#d1fa45' : '#647141',
            );
        break;
      case 'limpeza':
        for (let i = 0; i < 20; i++)
          for (let j = 0; j < 8; j++)
            g += dot(
              i * 9 + 6 + (20 - i) * 0.48 * cos(i + j),
              j * 10 + 10 + (20 - i) * 0.78 * sin(i * 4 + j),
              2.6,
              i > 10 ? '#d1fa45' : '#95a773',
            );
        break;
      case 'analise':
        for (let j = 0; j < 13; j++)
          g += `<path d="M-4 ${95 - j * 2} C 33 94 32 ${-34 + j * 6} 88 ${17 + j * 3} S 145 ${98 - j * 3} 188 ${10 + j * 4}" fill="none" stroke="#d1fa45" opacity="${1 - j * 0.052}"/>`;
    }
    return `<svg aria-hidden="true" viewBox="0 0 180 94" preserveAspectRatio="xMidYMid slice">${g}</svg>`;
  };
  function stats(...items) {
    return `<div class="${items.length === 2 ? 'lab-pair' : 'lab-stats'}" aria-live="polite">${items.map(([label, id]) => `<div class="lab-stat"><span>${label}</span><strong id="${id}"></strong></div>`).join('')}</div>`;
  }
  const range = (id, name, max, value, step = 1, min = 0) =>
    `<label class="lab-input"><span class="lab-readout">${name}<output id="${id}-value" for="${id}"></output></span><input id="${id}" type="range" min="${min}" max="${max}" value="${value}" step="${step}" aria-label="${name}"></label>`;
  const result = (id = 'explain') => `<p class="lab-result" id="${id}" role="status"></p>`;
  const check = (id, name, on = false) =>
    `<label class="lab-toggle"><input id="${id}" type="checkbox" ${on ? 'checked' : ''}> ${name}</label>`;
  const tabs = (id, label, items) =>
    `<div class="lab-switch" id="${id}" role="group" aria-label="${label}">${items.map((v, i) => `<button type="button" aria-pressed="${!i}">${v}</button>`).join('')}</div>`;
  function connect(id, select) {
    const buttons = list('#' + id + ' button');
    buttons.forEach(
      (btn, i) =>
        (btn.onclick = () => {
          buttons.forEach((node, j) => node.setAttribute('aria-pressed', j === i));
          select(i);
        }),
    );
  }
  function sliderValue(id, formatted) {
    put(id + '-value', formatted);
    find('#' + id).setAttribute('aria-valuetext', formatted);
  }
  function bindRange(id, update, format = integer) {
    const control = find('#' + id);
    control.oninput = () => {
      const val = Number(control.value);
      sliderValue(id, format(val));
      update(val);
    };
    control.oninput();
  }
  const table = (columns, rows) =>
    `<div class="lab-scroll"><table class="lab-table"><thead><tr>${columns.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
  function download(blob, name) {
    if (!blob) return;
    const a = document.createElement('a');
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  function saveCSV(csv, name) {
    download(new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' }), name);
  }
  function triagem() {
    body.innerHTML =
      tabs('scenario', 'Cenário', ['Regra do projeto', 'Desafio de risco']) +
      '<div id="scenario-body" class="lab-content"></div>';
    const area = find('#scenario-body');
    function original() {
      const sample = [
        [152, 'Pix', 29000],
        [150, 'Pix', 25000],
        [151, 'Pix', 22000],
        [153, 'TED', 32000],
        [154, 'Boleto', 7500],
      ];
      area.innerHTML = `<p>Quais Pix superam o corte? Mova o limite. Valores iguais ao corte e outros meios de pagamento ficam fora da fila.</p>
      ${range('amountLimit', 'Selecionar Pix acima de', 35000, 22000, 500)}
      ${stats(['Selecionados', 'pick'], ['Proporção', 'ratio'], ['Valor em análise', 'value'])}
      ${table(['ID', 'Meio', 'Valor', 'Decisão'], sample.map(([id, kind, amount]) => `<tr><td>${id}</td><td>${kind}</td><td>${money(amount)}</td><td></td></tr>`).join(''))}
      <p class="lab-small">Os Pix 152 e 150 vêm do estudo. Os outros três registros são ilustrativos. Um alerta pede revisão e não confirma fraude.</p>
      <div class="lab-buttons"><button type="button" class="lab-action" id="restore">Restaurar R$ 22 mil</button><button type="button" class="lab-action primary" id="start-game">Testar o desafio</button></div>`;
      bindRange(
        'amountLimit',
        (value) => {
          const accepted = sample.filter(([, kind, a]) => kind === 'Pix' && a > value);
          put('pick', accepted.length + ' de ' + sample.length);
          put('ratio', pct(accepted.length / sample.length));
          put('value', money(accepted.reduce((s, r) => s + r[2], 0)));
          list('tbody tr').forEach((tr, i) => {
            const [, kind, a] = sample[i],
              ok = accepted.includes(sample[i]);
            tr.classList.toggle('chosen', ok);
            tr.lastElementChild.textContent = ok
              ? 'Revisar'
              : kind !== 'Pix'
                ? 'Outro meio'
                : a === value
                  ? 'Igual ao corte'
                  : 'Abaixo';
          });
        },
        money,
      );
      find('#restore').onclick = () => {
        find('#amountLimit').value = 22000;
        find('#amountLimit').oninput();
      };
      find('#start-game').onclick = () => {
        const btn = list('#scenario button')[1];
        btn.click();
        btn.focus();
        dlg.querySelector('.lab-main').scrollTop = 0;
      };
    }
    connect('scenario', (i) => (i ? challenge(area) : original()));
    original();
  }
  function challenge(area) {
    let mode = 'amount',
      revealed = false;
    const limits = { amount: 30000, risk: 65 };
    let ids = chosen(mode, limits.amount);
    area.innerHTML = `<p>Agora são cinco Pix fictícios do Estúdio Horizonte. Você pode revisar dois. Escolha por valor, risco ou manualmente.</p>
    ${tabs('method', 'Critério de seleção', ['Valor', 'Risco', 'Manual'])}
    ${range('rule', 'Acima de', 50000, 30000, 1000)}
    ${stats(['Sua fila', 'totalCount'], ['Valor em análise', 'totalValue'])}
    ${table(['Pix', 'Valor', 'Risco', 'Resultado'], transactions.map((t) => `<tr><td><label><input type="checkbox" aria-label="Pix ${t.id}">${t.id}</label></td><td>${money(t.amount)}</td><td>${t.risk}/100</td><td>—</td></tr>`).join(''))}
    <div class="lab-buttons"><button type="button" class="lab-action primary" id="decide">Conferir resultado</button><button type="button" class="lab-action" id="again">Reiniciar</button><button hidden type="button" class="lab-action" id="outCsv">Baixar CSV</button></div>
    ${result('feedback')}
    <details><summary>Como o modelo calcula o risco?</summary>
    <p class="lab-small">Esta regressão logística usa 160 exemplos fictícios de treino e três sinais. Os cinco Pix do desafio estão fora do treino. A pontuação serve só para este exercício.</p>
    <p class="lab-small">Teste uma variação do Pix 149 sem alterar a fila.</p>
    ${check('dev', 'Dispositivo novo', true)}${check('dest', 'Destinatário novo', true)}${check('hour', 'Horário atípico', true)}
    ${result('whatif')}</details>`;
    const slider = find('#rule'),
      vote = find('#decide'),
      exporter = find('#outCsv');
    const checks = list('tbody input');
    function update() {
      const manual = mode === 'custom';
      list('#method button').forEach((btn, i) =>
        btn.setAttribute('aria-pressed', mode === ['amount', 'risk', 'custom'][i]),
      );
      slider.closest('label').hidden = manual;
      if (!manual) {
        slider.max = mode === 'risk' ? 100 : 50000;
        slider.step = mode === 'risk' ? 5 : 1000;
        slider.value = limits[mode];
        sliderValue('rule', mode === 'risk' ? limits.risk + ' pontos' : money(limits.amount));
        ids = chosen(mode, limits[mode]);
      }
      const report = evaluate(ids);
      put('totalCount', ids.length + ' de 5');
      put('totalValue', money(report.total));
      checks.forEach((box, i) => {
        const p = transactions[i],
          tr = box.closest('tr');
        box.checked = ids.includes(p.id);
        tr.classList.toggle('chosen', box.checked);
        tr.lastElementChild.textContent = revealed ? (p.fraud ? 'Fraude' : 'Legítimo') : '—';
      });
      vote.disabled = ids.length !== 2;
      vote.hidden = revealed;
      exporter.hidden = !revealed || vote.disabled;
      let note = 'Confira o resultado ou marque dois Pix na lista para montar sua própria fila.';
      if (vote.disabled) note = 'Selecione exatamente dois Pix. A fila atual tem ' + ids.length + '.';
      else if (revealed) {
        const good = report.hits.length;
        note =
          'Sua fila identificou ' +
          good +
          ' de 2 fraudes (' +
          money(report.exposure) +
          '). ' +
          (good === 2
            ? 'Nenhum pagamento legítimo foi selecionado.'
            : good === 1
              ? 'Um pagamento legítimo entrou na fila.'
              : 'Os dois pagamentos eram legítimos.') +
          ' Nesta amostra, os dois maiores valores capturam uma fraude e as duas maiores pontuações capturam as duas.';
      }
      put('feedback', note);
    }
    connect('method', (i) => {
      mode = ['amount', 'risk', 'custom'][i];
      update();
    });
    checks.forEach(
      (box, i) =>
        (box.onchange = () => {
          const id = transactions[i].id;
          ids = box.checked ? [...ids, id] : ids.filter((v) => v !== id);
          mode = 'custom';
          update();
        }),
    );
    slider.oninput = () => {
      limits[mode] = Number(slider.value);
      update();
    };
    vote.onclick = () => {
      revealed = true;
      update();
      exporter.focus({ preventScroll: true });
      find('#feedback').scrollIntoView({
        block: 'nearest',
        behavior: reducedMotion.matches ? 'instant' : 'smooth',
      });
    };
    find('#again').onclick = () => {
      limits.amount = 30000;
      limits.risk = 65;
      mode = 'amount';
      revealed = false;
      update();
    };
    exporter.onclick = () =>
      saveCSV(
        [
          'pix;valor;risco;selecionado;fraude_simulada',
          ...transactions.map((p) => [p.id, p.amount, p.risk, +ids.includes(p.id), +p.fraud].join(';')),
        ].join('\r\n'),
        'desafio-pix.csv',
      );
    const refresh = () =>
      put(
        'whatif',
        'Pontuação simulada de ' +
          score({ device: find('#dev').checked, payee: find('#dest').checked, odd: find('#hour').checked }) +
          ' em 100.',
      );
    list('details input').forEach((b) => (b.onchange = refresh));
    refresh();
    update();
  }
  function threshold() {
    const set = sampleScores.slice().sort((a, b) => b[0] - a[0]);
    const totalFrauds = set.reduce((s, p) => s + p[1], 0);
    body.innerHTML = `<p>O teste tem 50 transações e uma fraude. Mude o limite para comparar alertas sem treinar o modelo de novo.</p>
    ${range('limit', 'Limite de decisão', 100, 50)}
    <div class="lab-buttons"><button class="lab-action" id="standard">Usar 50%</button><button class="lab-action" id="sensitive">Usar 15%</button></div>
    <div class="lab-bars" role="img" aria-label="Pontuações em ordem decrescente. A fraude ocupa a terceira posição.">${set.map(([p, label]) => `<i style="height:${p * 100}%" class="${label ? 'truth' : ''}" title="${pct(p)} · ${label ? 'Fraude' : 'Legítima'}"></i>`).join('')}</div>
    <p class="lab-small">Cada barra representa um pagamento. O verde sinaliza alertas. A borda branca identifica a fraude do teste.</p>
    ${stats(['Alertas', 'alerts'], ['Precisão', 'precision'], ['Recall', 'recall'])}
    ${result()}
    <button type="button" class="lab-action" id="downloadTest">Baixar classificação em CSV</button>`;
    let limit;
    bindRange(
      'limit',
      (val) => {
        limit = val / 100;
        const flagged = set.filter(([p]) => p >= limit);
        const truePos = flagged.reduce((s, row) => s + row[1], 0);
        const bad = flagged.length - truePos,
          miss = totalFrauds - truePos;
        list('.lab-bars i').forEach((b, i) => b.classList.toggle('raised', set[i][0] >= limit));
        find('.lab-bars').style.setProperty('--cut', val + '%');
        put('alerts', flagged.length);
        put('precision', flagged.length ? pct(truePos / flagged.length) : '—');
        put('recall', pct(truePos / totalFrauds));
        put(
          'explain',
          (miss ? 'A fraude ficou abaixo do limite. ' : 'A fraude entrou na fila. ') +
            ('O teste gerou ' +
              bad +
              (bad === 1 ? ' falso positivo' : ' falsos positivos') +
              ' e a acurácia ficou em ' +
              pct(1 - (miss + bad) / set.length)) +
            '. A amostra é pequena demais para definir um limite de produção.',
        );
      },
      (x) => x + '%',
    );
    function use(val) {
      find('#limit').value = val;
      find('#limit').oninput();
    }
    find('#standard').onclick = () => use(50);
    find('#sensitive').onclick = () => use(15);
    find('#downloadTest').onclick = () =>
      saveCSV(
        [
          'pontuacao;fraude;limite;alerta',
          ...sampleScores.map(([p, y]) => [p, y, limit, +(p >= limit)].join(';').replaceAll('.', ',')),
        ].join('\r\n'),
        'classificacao-ml.csv',
      );
  }
  function canais() {
    const channels = [
      ['Pix', 163, 11, 1918039.76, 208018.2],
      ['TED', 59, 3, 563120.02, 24408.17],
      ['Boleto', 62, 2, 560620.45, 104079.75],
      ['Cartão', 41, 2, 274832.04, 12692.22],
    ];
    body.innerHTML = `<p>O estudo em SQLite reúne 325 transações sintéticas. Troque a métrica para descobrir qual meio de pagamento concentra mais risco.</p>
    ${tabs('metric', 'Comparar meios de pagamento', ['Casos', 'Taxa de fraude', 'Valor fraudado', '% do volume'])}
    ${channels.map(([name]) => `<div class="lab-meter"><span>${name}</span><span class="lab-track"><i></i></span><output></output></div>`).join('')}
    ${result()}
    <p class="lab-small">A taxa compara contagens. O percentual do volume compara o valor fraudado com o total movimentado em cada canal.</p>`;
    function show(i) {
      const data = channels.map(
        ([, count, num, total, value]) => [num, num / count, value, value / total][i],
      );
      const max = Math.max(...data);
      list('.lab-meter').forEach((row, j) => {
        const n = data[j];
        row.classList.toggle('max', n === max);
        row.querySelector('i').style.width = (n / max) * 100 + '%';
        row.querySelector('output').textContent = i === 0 ? n : i === 2 ? cash(n) : pct(n);
      });
      put(
        'explain',
        [
          'O Pix concentra 11 das 18 fraudes confirmadas.',
          'O Pix também apresenta a maior taxa por quantidade, com 11 fraudes em 163 transações.',
          'O Pix concentra o maior valor fraudado. Compare agora o percentual de cada canal.',
          'O boleto lidera em proporção financeira. Só dois casos comprometeram 18,57% do valor movimentado no canal.',
        ][i],
      );
    }
    connect('metric', show);
    show(0);
  }
  function boletos() {
    const clientKey = (n) => 'C' + String(n).padStart(3, '0');
    body.innerHTML = `<p>Monte um extrato com a base de 100 boletos fictícios. A situação de cada título vem do arquivo original.</p>
    <div class="lab-columns">
      <label class="lab-input">Cliente<select id="customer">${Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}">${clientKey(i + 1)}</option>`).join('')}</select></label>
      <label class="lab-input">Situação<select id="bill-status"><option value="">Todas</option><option>Pago</option><option>Vencido</option><option>Em aberto</option></select></label>
    </div>
    <p class="lab-small" id="mask"></p>
    ${stats(['Boletos', 'bills'], ['Valor total', 'bill-total'])}
    <div id="statement"></div>
    <button type="button" class="lab-action primary" id="receipt">Baixar extrato em PNG</button>`;
    const customer = find('#customer'),
      status = find('#bill-status'),
      button = find('#receipt');
    const headers = ['Boleto', 'Vencimento', 'Valor', 'Situação'];
    let rows, account, mask, value;
    function refresh() {
      const id = Number(customer.value);
      account = clientKey(id);
      mask =
        (id <= 5 ? 'CPF ***.***.***-' : 'CNPJ **.***.***/****-') +
        account.slice(-2) +
        '    ·    c***@example.com';
      const records = invoices.filter((r) => r[0] === id && (!status.value || r[4] === status.value));
      rows = records.map(([, code, date, cents, state]) => [code, date, cash(cents / 100), state]);
      value = cash(records.reduce((sum, r) => sum + r[3], 0) / 100);
      put('mask', mask);
      put('bills', rows.length);
      put('bill-total', value);
      find('#statement').innerHTML = rows.length
        ? table(
            headers,
            rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join(''),
          )
        : '<p role="status">Este cliente não tem boletos nessa situação.</p>';
      button.disabled = !rows.length;
    }
    customer.onchange = refresh;
    status.onchange = refresh;
    refresh();
    button.onclick = () => {
      const canvas = document.createElement('canvas');
      const filename = `extrato-${account}.png`;
      const h = 350 + rows.length * 45;
      canvas.width = 1760;
      canvas.height = h * 2;
      const ctx = canvas.getContext('2d');
      ctx.scale(2, 2);
      ctx.fillStyle = '#10110f';
      ctx.fillRect(0, 0, 880, h);
      const write = (msg, x, y, size, color = '#f4f4eb', weight = 400) => {
        ctx.font = weight + ' ' + size + 'px Arial, sans-serif';
        ctx.fillStyle = color;
        ctx.fillText(msg, x, y);
      };
      write('LUCAS FREIRE    /    AUTOMAÇÃO DE BOLETOS', 40, 50, 16, '#d1fa45', 600);
      write('Extrato de ' + account, 40, 106, 40, '#f4f4eb', 700);
      write(mask, 40, 144, 19, '#b7bfac');
      write(
        'Filtro  /  ' +
          (status.value || 'Todas as situações') +
          '    ·    ' +
          rows.length +
          ' de ' +
          invoices.filter((r) => r[0] === Number(customer.value)).length,
        40,
        185,
        18,
      );
      ctx.textAlign = 'right';
      write(value, 840, 106, 34, '#d1fa45', 700);
      ctx.textAlign = 'left';
      [headers, ...rows].forEach((row, i) => {
        const y = 238 + 45 * i;
        ctx.fillStyle = '#34392d';
        ctx.fillRect(40, y + 14, 800, 1);
        row.forEach((cell, j) =>
          write(cell, [40, 220, 442, 695][j], y, 19, i ? '#f4f4eb' : '#d1fa45', i ? 400 : 600),
        );
      });
      write('Demonstração com dados fictícios. Sem valor para pagamento.', 40, h - 40, 17, '#b7bfac');
      canvas.toBlob((blob) => download(blob, filename), 'image/png');
    };
  }
  function scoring() {
    body.innerHTML = `<p>As cinco transações anteriores têm média de R$ 1.000. Ajuste os sinais e acompanhe a prioridade que a consulta SQL atribuiria à próxima transação.</p>
  ${range('case-amount', 'Valor da transação', 6000, 3200, 100, 2000)}
  ${range('baseRisk', 'Risco prévio', 100, 88)}
  ${check('fast', 'Até 5 minutos desde a operação anterior', true)}
  ${check('night', 'Entre 0h e 4h59')}
  ${stats(['Pontos', 'points'], ['Prioridade', 'priority'])}
  ${result()}
  <details><summary>Quais são as regras?</summary>
  <p class="lab-small">Risco prévio a partir de 90 soma 3 pontos. Valor a partir do triplo da média soma 2. Um intervalo de até 5 minutos soma 2. A madrugada soma 1.</p>
  <p class="lab-small">Até 2 pontos, P4. Com 3 ou 4, P3. Com 5, P2. A partir de 6, P1. Esta simulação usa uma conta fictícia e valores a partir de R$ 2.000.</p></details>`;
    function calculate() {
      const active = [
        [+find('#baseRisk').value >= 90, 'risco prévio', 3],
        [+find('#case-amount').value >= 3000, 'valor fora do padrão', 2],
        [find('#fast').checked, 'intervalo curto', 2],
        [find('#night').checked, 'madrugada', 1],
      ].filter((row) => row[0]);
      const points = active.reduce((sum, item) => sum + item[2], 0);
      put('points', points + ' de 8');
      put(
        'priority',
        points >= 6
          ? 'P1 · Imediata'
          : points === 5
            ? 'P2 · Alta'
            : points >= 3
              ? 'P3 · Média'
              : 'P4 · Baixa',
      );
      put(
        'explain',
        points
          ? 'A regra somou ' + active.map(([, label, n]) => label + ' (+' + n + ')').join(', ') + '.'
          : 'Nenhum dos quatro sinais foi acionado.',
      );
    }
    bindRange('case-amount', calculate, money);
    bindRange('baseRisk', calculate);
    list('[type="checkbox"]').forEach((control) => (control.onchange = calculate));
  }
  function classes() {
    const models = [
      { hits: 0, fp: 27, accuracy: '99,59%' },
      { hits: 318, fp: 5241, accuracy: '95,19%' },
    ];
    body.innerHTML = `<p>O mesmo teste tem 429 fraudes. Compare treinar com o peso padrão e dar mais peso à classe rara.</p>
    ${tabs('model', 'Pesos da regressão logística', ['Padrão', 'Balanceado'])}
    ${stats(['Acurácia', 'accuracy'], ['Recall', 'model-recall'], ['Alertas', 'review'])}
    ${table(['Indicador', 'Quantidade'], ['Fraudes detectadas', 'Fraudes perdidas', 'Falsos positivos'].map((name, i) => `<tr><td>${name}</td><td id="measure-${i}"></td></tr>`).join(''))}
    ${range('capacity', 'Capacidade de revisão', 6000, 1000, 50, 0)}
    ${result()}
    <p class="lab-small">A capacidade é hipotética. Para estimar quantas fraudes seriam encontradas em uma fila parcial, seria preciso conhecer a ordem de revisão.</p>`;
    let model = models[0];
    function calculate() {
      const { hits, fp, accuracy } = model;
      const count = hits + fp;
      const overflow = Math.max(0, count - Number(find('#capacity').value));
      put('accuracy', accuracy);
      put('model-recall', pct(hits / 429));
      put('review', integer(count));
      [hits, 429 - hits, fp].forEach((v, i) => put('measure-' + i, integer(v)));
      put(
        'explain',
        (hits
          ? 'O modelo sinalizou 318 das 429 fraudes. '
          : 'Mesmo acertando 99,59% do teste, o modelo deixou passar todas as fraudes. ') +
          (overflow
            ? integer(overflow) +
              (overflow === 1 ? ' alerta fica' : ' alertas ficam') +
              ' fora da capacidade de revisão.'
            : 'A equipe consegue revisar a fila inteira.'),
      );
    }
    connect('model', (i) => {
      model = models[i];
      calculate();
    });
    bindRange('capacity', calculate);
  }
  function limpeza() {
    const sample =
      'id,canal,valor\n101, Pix,360\n102, TED,280\n101,Pix,360\n\n103, Boleto ,355\n102, TED,280';
    body.innerHTML = `<p>Edite a amostra separada por vírgulas. A limpeza remove espaços nas bordas dos campos e linhas vazias. Tudo acontece no seu navegador.</p>
  <label class="lab-input">CSV de entrada<textarea rows="5" spellcheck="false" maxlength="16000" id="dirty"></textarea></label>
  ${check('unique', 'Remover linhas repetidas', true)}
  ${stats(['Registros de entrada', 'before'], ['Registros de saída', 'after'])}
  <pre id="cleaned" role="status"></pre>
  <button type="button" class="lab-action" id="resetCsv">Restaurar amostra</button>`;
    const input = find('#dirty');
    function clean() {
      try {
        const data = parseCSV(input.value).filter((row) => row.some(Boolean));
        if (!data.length) throw Error('Insira um cabeçalho e os dados.');
        const [head, ...records] = data;
        if (head.length < 2) throw Error('Use vírgulas para separar as colunas.');
        if (head.some((col) => !col)) throw Error('Preencha os nomes de todas as colunas.');
        if (records.some((row) => row.length !== head.length))
          throw Error('Confira o número de colunas em cada linha.');
        const result = find('#unique').checked
          ? Array.from(new Map(records.map((row) => [JSON.stringify(row), row])).values())
          : records;
        const field = (str) => (/[",\r\n]/.test(str) ? '"' + str.replaceAll('"', '""') + '"' : str);
        put('before', integer(records.length));
        put('after', integer(result.length));
        put('cleaned', [head, ...result].map((row) => row.map(field).join(',')).join('\n'));
      } catch (err) {
        put('before', '—');
        put('after', '—');
        put('cleaned', err.message);
      }
    }
    input.oninput = clean;
    find('#unique').onchange = clean;
    find('#resetCsv').onclick = () => {
      input.value = sample;
      find('#unique').checked = true;
      clean();
    };
    find('#resetCsv').onclick();
  }
  function analise() {
    const fixed = [135, 160, 145, 95, 120, 170];
    body.innerHTML = `<p>Qual valor representa melhor uma compra típica? Mude a sétima compra e compare duas formas de resumir a mesma amostra fictícia.</p>
    ${range('lastValue', 'Sétima compra', 5000, 800, 5, 0)}
    <div class="lab-bars simple" role="img">${[...fixed, 0].map(() => '<i></i>').join('')}</div>
    <p id="order-values" class="lab-small"></p>
    ${stats(['Média', 'avg'], ['Mediana', 'middle'])}
    ${result()}
    <div class="lab-buttons"><button type="button" class="lab-action" id="usual">Compra de R$ 150</button><button type="button" class="lab-action" id="big">Compra de R$ 5 mil</button></div>`;
    bindRange(
      'lastValue',
      (v) => {
        const data = [...fixed, v];
        const median = data.slice().sort((a, b) => a - b)[3];
        const mean = data.reduce((s, n) => s + n, 0) / data.length;
        const max = Math.max(...data);
        list('.lab-bars i').forEach((bar, i) => {
          bar.style.height = (data[i] / max) * 100 + '%';
          bar.title = money(data[i]);
          bar.classList.toggle('raised', i === 6);
        });
        const labels = data.map(money).join(' · ');
        find('.lab-bars').setAttribute('aria-label', 'Valor das sete compras. ' + labels);
        put('order-values', labels);
        put('avg', cash(mean));
        put('middle', cash(median));
        put(
          'explain',
          v > 170
            ? 'A sétima compra já é a maior. A cada R$ 700 a mais, a média sobe R$ 100 e a mediana continua em R$ 145.'
            : 'A mediana é a quarta compra em ordem de valor. A média considera todos os valores, inclusive os extremos.',
        );
      },
      money,
    );
    const use = (v) => {
      find('#lastValue').value = v;
      find('#lastValue').oninput();
    };
    find('#usual').onclick = () => use(150);
    find('#big').onclick = () => use(5000);
  }
  const views = { triagem, threshold, canais, boletos, score: scoring, classes, limpeza, analise };
  const rows = Array.from(lab.querySelectorAll('.lab-row'));
  const filters = Array.from(lab.querySelectorAll('.lab-filters button'));
  let filtered = rows,
    current;
  function show(row) {
    current = row;
    const index = filtered.indexOf(row) + 1;
    dlg.querySelector('#lab-category').textContent =
      `${String(index).padStart(2, '0')} / ${String(filtered.length).padStart(2, '0')}  ·  ${row.dataset.group}`;
    const title = dlg.querySelector('#lab-title');
    title.textContent = row.querySelector('strong').textContent;
    const link = dlg.querySelector('#lab-link');
    link.href = row.querySelector('a').href;
    link.textContent = row.dataset.group === 'Aplicações' ? 'Abrir aplicativo' : 'Ver estudo completo';
    views[row.dataset.case]();
    if (!dlg.open) dlg.showModal();
    else {
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
      if (!reducedMotion.matches && body.animate)
        body.animate(
          [
            { opacity: 0.5, transform: 'translateY(8px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 220, easing: 'ease-out' },
        );
    }
    dlg.querySelector('.lab-main').scrollTop = 0;
  }
  rows.forEach((row) => {
    row.querySelector('.lab-art').innerHTML = art(row.dataset.case);
    row.querySelector('.lab-open').onclick = () => show(row);
  });
  filters.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        filters.forEach((node) => node.setAttribute('aria-pressed', node === btn));
        rows.forEach((row) => (row.hidden = i !== 0 && row.dataset.group !== btn.textContent));
        filtered = rows.filter((row) => !row.hidden);
        lab.querySelector('.lab-filters span').textContent = filtered.length + ' projetos';
      }),
  );
  lab.querySelector('#lab-play').onclick = () => {
    const pix = rows.find((row) => row.dataset.case === 'triagem');
    if (pix.hidden) filters[0].click();
    show(pix);
    list('#scenario button')[1].click();
  };
  dlg.querySelector('.lab-dismiss').onclick = () => dlg.close();
  dlg.querySelector('.lab-next').onclick = () =>
    show(filtered[(filtered.indexOf(current) + 1) % filtered.length]);
  dlg.addEventListener('click', (e) => {
    if (e.target !== dlg) return;
    const r = dlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
  });
  dlg.addEventListener('close', () => {
    if (!dlg.open) {
      body.replaceChildren();
      dlg.querySelector('#lab-title').removeAttribute('tabindex');
    }
  });
})();
