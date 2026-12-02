(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5521976282604';
  const PIX_KEY_PHONE = '+5521976282604';
  const PIX_KEY_DISPLAY = '(21) 97628-2604';
  const MERCHANT_NAME = 'LUCCAS BOMFIM';
  const MERCHANT_CITY = 'RIO DE JANEIRO';

  // --- Tema Claro / Escuro ---
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('lb-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('lb-theme', next);
  });

  // --- Menu Mobile ---
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.hidden = !isOpen;
  }

  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    setDrawerOpen(!expanded);
  });

  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  // --- Filtro do Portfólio ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'todos';
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        card.hidden = filter !== 'todos' && category !== filter;
      });
    });
  });

  // --- Modal Nativo de Projetos ---
  const PROJECTS = [
    {
      category: 'URBANISMO // IMPLANTAÇÃO CAD',
      title: 'Implantação Urbana — Praça do Osa (Duque de Caxias)',
      description:
        'Projeto básico de implantação de praça e área esportiva em Duque de Caxias - RJ, integrando levantamento em imagem aérea, pavimentação intertravada (1.533,37 m²), arquibancada e detalhamento completo de quiosque (planta baixa, fachada frontal e corte AA).',
      specs: [
        ['Escalas', '1:225 (Implantação) / 1:75 (Quiosque)'],
        ['Local', 'Duque de Caxias - RJ'],
        ['Entregáveis', 'Prancha DWG + PDF + Quadros'],
        ['Software', 'AutoCAD']
      ]
    },
    {
      category: 'AUTOCAD 2D // PLANTA DE LAYOUT',
      title: 'Planta de Layout — Clínica da Família (Parada Morabi)',
      description:
        'Projeto de reforma e organização espacial em AutoCAD 2D para unidade de saúde, com setorização clínica completa (consultórios, vacina, coleta, farmácia, recepção e áreas técnicas), acessibilidade, quadro de esquadrias e especificação de materiais.',
      specs: [
        ['Escala', '1:75'],
        ['Local', 'Parada Morabi — Duque de Caxias - RJ'],
        ['Entregáveis', 'DWG + PDF + Quadro de Esquadrias'],
        ['Software', 'AutoCAD']
      ]
    },
    {
      category: 'AUTOCAD 2D // REFORMA & OBRA',
      title: 'Planta de Demolir e Construir — Parada Angélica',
      description:
        'Prancha executiva de reforma e expansão diferenciando com clareza alvenarias existentes, elementos a demolir e novas paredes a construir, garantindo leitura imediata para equipe de obra e fiscalização.',
      specs: [
        ['Escala', '1:75'],
        ['Local', 'Parada Angélica — Duque de Caxias - RJ'],
        ['Entregáveis', 'DWG + PDF + Notas Executivas'],
        ['Software', 'AutoCAD']
      ]
    },
    {
      category: 'PREFEITURA // IMPLANTAÇÃO & ART',
      title: 'Implantação para Prefeitura — Piscina (Ilha do Governador)',
      description:
        'Planta de implantação/situação cotada para piscina semi-enterrada em terreno de 75 m², com afastamentos laterais e de fundos, deck elevado (+0,40 m), casa de máquinas, quadro de áreas e atendimento à ABNT NBR 10339.',
      specs: [
        ['Escala', '1:50'],
        ['Local', 'Ilha do Governador — Rio de Janeiro - RJ'],
        ['Entregáveis', 'DWG + PDF + Quadro de Áreas + ART'],
        ['Norma', 'ABNT NBR 10339']
      ]
    },
    {
      category: 'EXECUTIVO // CORTES TÉCNICOS',
      title: 'Cortes Técnicos A-A e B-B — Piscina Semi-Enterrada',
      description:
        'Cortes longitudinal (A-A) e transversal (B-B) detalhando cota de nível do terreno, profundidade enterrada (1,00 m) e borda elevada com deck (+0,40 m), base nivelada e preenchimento lateral construtivo.',
      specs: [
        ['Vistas', 'Corte Longitudinal A-A e Transversal B-B'],
        ['Especificação', 'Casco 6,00 × 2,90 × 1,40 m (~22.500 L)'],
        ['Entregáveis', 'Prancha Executiva DWG + PDF'],
        ['Aplicação', 'Execução em Obra e Prefeitura']
      ]
    },
    {
      category: 'ESTRUTURAL // CONCRETO ARMADO',
      title: 'Detalhamento Estrutural de Armaduras (NBR 6118)',
      description:
        'Prancha de detalhamento construtivo em concreto armado (Fck ≥ 25 MPa) contemplando sapata isolada, seção transversal de pilar, viga baldrame inferior e encontro laje-parede com dupla malha CA-50 e cobrimento normativo.',
      specs: [
        ['Norma', 'ABNT NBR 6118'],
        ['Concreto / Aço', 'Fck ≥ 25 MPa • Aço CA-50'],
        ['Elementos', 'Sapata, Pilar, Baldrame e Laje'],
        ['Apoio', 'Cálculo Estrutural + Excel Técnico']
      ]
    }
  ];

  const dialog = document.getElementById('project-dialog');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogCategory = document.getElementById('dialog-category');
  const dialogPreview = document.getElementById('dialog-preview');
  const dialogDesc = document.getElementById('dialog-description');
  const dialogSpecs = document.getElementById('dialog-specs');
  const dialogWhatsapp = document.getElementById('dialog-whatsapp');
  const dialogClose = document.getElementById('dialog-close');
  const dialogCloseBtn = document.getElementById('dialog-close-btn');

  document.querySelectorAll('.open-project').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.projectId);
      const project = PROJECTS[idx];
      if (!project || !dialog) return;

      const cardThumb = btn.closest('.project-card')?.querySelector('.project-thumb img, .project-thumb svg');
      dialogCategory.textContent = project.category;
      dialogTitle.textContent = project.title;
      dialogDesc.textContent = project.description;

      dialogPreview.innerHTML = '';
      if (cardThumb) {
        dialogPreview.appendChild(cardThumb.cloneNode(true));
      }

      dialogSpecs.innerHTML = '';
      project.specs.forEach(([label, val]) => {
        const wrapper = document.createElement('div');
        const dt = document.createElement('dt');
        dt.textContent = label;
        const dd = document.createElement('dd');
        dd.textContent = val;
        wrapper.append(dt, dd);
        dialogSpecs.appendChild(wrapper);
      });

      const msg = encodeURIComponent(`Olá Luccas, vi o projeto "${project.title}" no seu site e gostaria de um orçamento parecido.`);
      dialogWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;

      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    });
  });

  dialogClose?.addEventListener('click', () => dialog?.close());
  dialogCloseBtn?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  // --- Gerador de Pix BR Code (EMVCo BACEN) ---
  function emvField(id, value) {
    const len = String(value.length).padStart(2, '0');
    return `${id}${len}${value}`;
  }

  function crc16Ccitt(str) {
    let crc = 0xffff;
    for (let i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) {
        if (crc & 0x8000) {
          crc = ((crc << 1) ^ 0x1021) & 0xffff;
        } else {
          crc = (crc << 1) & 0xffff;
        }
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, '0');
  }

  function buildPixPayload(amount) {
    const gui = emvField('00', 'br.gov.bcb.pix');
    const key = emvField('01', PIX_KEY_PHONE);
    const merchantAccount = emvField('26', gui + key);

    let payload =
      emvField('00', '01') +
      merchantAccount +
      emvField('52', '0000') +
      emvField('53', '986');

    if (amount > 0) {
      payload += emvField('54', amount.toFixed(2));
    }

    payload +=
      emvField('58', 'BR') +
      emvField('59', MERCHANT_NAME) +
      emvField('60', MERCHANT_CITY) +
      emvField('62', emvField('05', '***')) +
      '6304';

    return payload + crc16Ccitt(payload);
  }

  // --- Encoder QR Code Byte-Mode (ISO/IEC 18004, EC Level M, Versões 1..10) ---
  const QR = (() => {
    // [totalCodewords, ecPerBlock, [[numBlocks, dataPerBlock], ...]]
    const VERSIONS_M = {
      1: [26, 10, [[1, 16]]],
      2: [44, 16, [[1, 28]]],
      3: [70, 26, [[1, 44]]],
      4: [100, 18, [[2, 32]]],
      5: [134, 24, [[2, 43]]],
      6: [172, 16, [[4, 27]]],
      7: [196, 18, [[4, 31]]],
      8: [242, 22, [[2, 38], [2, 39]]],
      9: [292, 22, [[3, 36], [2, 37]]],
      10: [346, 26, [[4, 43], [1, 44]]]
    };

    const ALIGNMENT_POS = {
      1: [],
      2: [6, 18],
      3: [6, 22],
      4: [6, 26],
      5: [6, 30],
      6: [6, 34],
      7: [6, 22, 38],
      8: [6, 24, 42],
      9: [6, 26, 46],
      10: [6, 28, 50]
    };

    const GF_EXP = new Uint8Array(512);
    const GF_LOG = new Uint8Array(256);
    {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        GF_EXP[i] = x;
        GF_LOG[x] = i;
        x <<= 1;
        if (x & 0x100) x ^= 0x11d;
      }
      for (let i = 255; i < 512; i++) {
        GF_EXP[i] = GF_EXP[i - 255];
      }
    }

    function gfMul(a, b) {
      if (a === 0 || b === 0) return 0;
      return GF_EXP[GF_LOG[a] + GF_LOG[b]];
    }

    function rsGenerator(degree) {
      let poly = [1];
      for (let i = 0; i < degree; i++) {
        const next = new Array(poly.length + 1).fill(0);
        const factor = GF_EXP[i];
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], factor);
        }
        poly = next;
      }
      return poly;
    }

    function rsRemainder(data, ecLen) {
      const gen = rsGenerator(ecLen);
      const res = new Uint8Array(data.length + ecLen);
      res.set(data);
      for (let i = 0; i < data.length; i++) {
        const factor = res[i];
        if (factor !== 0) {
          for (let j = 0; j < gen.length; j++) {
            res[i + j] ^= gfMul(gen[j], factor);
          }
        }
      }
      return res.slice(data.length);
    }

    function pickVersion(byteLen) {
      for (let v = 1; v <= 10; v++) {
        const [, , blocks] = VERSIONS_M[v];
        const capBytes = blocks.reduce((acc, [n, d]) => acc + n * d, 0);
        const headerBits = 4 + (v <= 9 ? 8 : 16);
        if (headerBits + byteLen * 8 <= capBytes * 8) return v;
      }
      throw new Error('Texto muito longo para QR Code v1-10.');
    }

    function encodeData(bytes, version) {
      const [, ecPerBlock, blocks] = VERSIONS_M[version];
      const totalDataBytes = blocks.reduce((acc, [n, d]) => acc + n * d, 0);
      const bits = [];

      const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) {
          bits.push((val >>> i) & 1);
        }
      };

      pushBits(0b0100, 4); // Byte mode
      pushBits(bytes.length, version <= 9 ? 8 : 16);
      for (const b of bytes) pushBits(b, 8);

      const maxBits = totalDataBytes * 8;
      const terminator = Math.min(4, maxBits - bits.length);
      for (let i = 0; i < terminator; i++) bits.push(0);
      while (bits.length % 8 !== 0) bits.push(0);

      const padBytes = [0xec, 0x11];
      let p = 0;
      while (bits.length < maxBits) {
        pushBits(padBytes[p % 2], 8);
        p++;
      }

      const dataBytes = new Uint8Array(totalDataBytes);
      for (let i = 0; i < totalDataBytes; i++) {
        let b = 0;
        for (let k = 0; k < 8; k++) b = (b << 1) | bits[i * 8 + k];
        dataBytes[i] = b;
      }

      const dataBlocks = [];
      const ecBlocks = [];
      let offset = 0;
      for (const [count, len] of blocks) {
        for (let i = 0; i < count; i++) {
          const slice = dataBytes.slice(offset, offset + len);
          offset += len;
          dataBlocks.push(slice);
          ecBlocks.push(rsRemainder(slice, ecPerBlock));
        }
      }

      const interleaved = [];
      const maxDataLen = Math.max(...dataBlocks.map((b) => b.length));
      for (let i = 0; i < maxDataLen; i++) {
        for (const blk of dataBlocks) {
          if (i < blk.length) interleaved.push(blk[i]);
        }
      }
      for (let i = 0; i < ecPerBlock; i++) {
        for (const blk of ecBlocks) {
          interleaved.push(blk[i]);
        }
      }

      const remBits = version >= 2 && version <= 6 ? 7 : 0;
      const bitStream = [];
      for (const byte of interleaved) {
        for (let k = 7; k >= 0; k--) bitStream.push((byte >>> k) & 1);
      }
      for (let i = 0; i < remBits; i++) bitStream.push(0);
      return bitStream;
    }

    function createMatrix(version) {
      const size = version * 4 + 17;
      const modules = Array.from({ length: size }, () => new Uint8Array(size));
      const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

      const setFunc = (r, c, val) => {
        if (r >= 0 && r < size && c >= 0 && c < size) {
          modules[r][c] = val ? 1 : 0;
          isFunc[r][c] = 1;
        }
      };

      const drawFinder = (r0, c0) => {
        for (let dr = -1; dr <= 7; dr++) {
          for (let dc = -1; dc <= 7; dc++) {
            const rr = r0 + dr;
            const cc = c0 + dc;
            if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
            const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
            const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
            const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
            setFunc(rr, cc, inOuter && (onBorder || inInner));
          }
        }
      };

      drawFinder(0, 0);
      drawFinder(0, size - 7);
      drawFinder(size - 7, 0);

      const align = ALIGNMENT_POS[version];
      for (let ri = 0; ri < align.length; ri++) {
        for (let ci = 0; ci < align.length; ci++) {
          if (
            (ri === 0 && ci === 0) ||
            (ri === 0 && ci === align.length - 1) ||
            (ri === align.length - 1 && ci === 0)
          ) {
            continue;
          }
          const r = align[ri];
          const c = align[ci];
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const dist = Math.max(Math.abs(dr), Math.abs(dc));
              setFunc(r + dr, c + dc, dist === 2 || dist === 0);
            }
          }
        }
      }

      for (let i = 8; i < size - 8; i++) {
        setFunc(6, i, i % 2 === 0);
        setFunc(i, 6, i % 2 === 0);
      }

      // Reserva área de formato + dark module
      for (let i = 0; i < 9; i++) {
        if (i !== 6) {
          setFunc(8, i, 0);
          setFunc(i, 8, 0);
        }
      }
      for (let i = size - 8; i < size; i++) {
        setFunc(8, i, 0);
        setFunc(i, 8, 0);
      }
      setFunc(size - 8, 8, 1);

      if (version >= 7) {
        let rem = version << 12;
        for (let i = 5; i >= 0; i--) {
          if (rem & (1 << (i + 12))) {
            rem ^= 0x1f25 << i;
          }
        }
        const vBits = (version << 12) | rem;
        for (let i = 0; i < 18; i++) {
          const bit = (vBits >>> i) & 1;
          const a = size - 11 + (i % 3);
          const b = Math.floor(i / 3);
          setFunc(a, b, bit);
          setFunc(b, a, bit);
        }
      }

      return { size, modules, isFunc };
    }

    function placeData(matrix, bitStream) {
      const { size, modules, isFunc } = matrix;
      let idx = 0;
      let up = true;
      for (let col = size - 1; col >= 1; col -= 2) {
        if (col === 6) col--;
        for (let i = 0; i < size; i++) {
          const r = up ? size - 1 - i : i;
          for (let j = 0; j < 2; j++) {
            const c = col - j;
            if (!isFunc[r][c]) {
              modules[r][c] = idx < bitStream.length ? bitStream[idx++] : 0;
            }
          }
        }
        up = !up;
      }
    }

    function maskBit(mask, r, c) {
      switch (mask) {
        case 0: return (r + c) % 2 === 0;
        case 1: return r % 2 === 0;
        case 2: return c % 3 === 0;
        case 3: return (r + c) % 3 === 0;
        case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
        case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
        case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
        default: return false;
      }
    }

    function writeFormatBits(modules, size, mask) {
      // EC Level M = 00
      const data = (0b00 << 3) | mask;
      let rem = data << 10;
      for (let i = 4; i >= 0; i--) {
        if (rem & (1 << (i + 10))) {
          rem ^= 0x537 << i;
        }
      }
      const bits = ((data << 10) | rem) ^ 0x5412;

      for (let i = 0; i < 6; i++) modules[8][i] = (bits >>> (14 - i)) & 1;
      modules[8][7] = (bits >>> 8) & 1;
      modules[8][8] = (bits >>> 7) & 1;
      modules[7][8] = (bits >>> 6) & 1;
      for (let i = 0; i < 6; i++) modules[5 - i][8] = (bits >>> (5 - i)) & 1;

      for (let i = 0; i < 7; i++) modules[size - 1 - i][8] = (bits >>> (14 - i)) & 1;
      for (let i = 0; i < 8; i++) modules[8][size - 8 + i] = (bits >>> (7 - i)) & 1;
    }

    function penalty(modules, size) {
      let score = 0;
      for (let r = 0; r < size; r++) {
        let runColor = modules[r][0];
        let runLen = 1;
        for (let c = 1; c < size; c++) {
          if (modules[r][c] === runColor) {
            runLen++;
          } else {
            if (runLen >= 5) score += 3 + (runLen - 5);
            runColor = modules[r][c];
            runLen = 1;
          }
        }
        if (runLen >= 5) score += 3 + (runLen - 5);
      }
      for (let c = 0; c < size; c++) {
        let runColor = modules[0][c];
        let runLen = 1;
        for (let r = 1; r < size; r++) {
          if (modules[r][c] === runColor) {
            runLen++;
          } else {
            if (runLen >= 5) score += 3 + (runLen - 5);
            runColor = modules[r][c];
            runLen = 1;
          }
        }
        if (runLen >= 5) score += 3 + (runLen - 5);
      }
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const sum =
            modules[r][c] +
            modules[r][c + 1] +
            modules[r + 1][c] +
            modules[r + 1][c + 1];
          if (sum === 0 || sum === 4) score += 3;
        }
      }
      return score;
    }

    function generateMatrix(text) {
      const bytes = new TextEncoder().encode(text);
      const version = pickVersion(bytes.length);
      const bitStream = encodeData(bytes, version);
      const base = createMatrix(version);
      placeData(base, bitStream);

      let bestMask = 0;
      let bestScore = Infinity;
      let bestModules = null;

      for (let mask = 0; mask < 8; mask++) {
        const clone = base.modules.map((row) => new Uint8Array(row));
        for (let r = 0; r < base.size; r++) {
          for (let c = 0; c < base.size; c++) {
            if (!base.isFunc[r][c] && maskBit(mask, r, c)) {
              clone[r][c] ^= 1;
            }
          }
        }
        writeFormatBits(clone, base.size, mask);
        const s = penalty(clone, base.size);
        if (s < bestScore) {
          bestScore = s;
          bestMask = mask;
          bestModules = clone;
        }
      }

      return { size: base.size, modules: bestModules, mask: bestMask };
    }

    function toSvgString(text, quietZone = 4) {
      const { size, modules } = generateMatrix(text);
      const total = size + quietZone * 2;
      let path = '';
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (modules[r][c]) {
            path += `M${c + quietZone},${r + quietZone}h1v1h-1z`;
          }
        }
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" role="img" aria-label="QR Code Pix"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${path}" fill="#0f172a"/></svg>`;
    }

    return { toSvgString };
  })();

  // --- Inicializa Seção Pix ---
  const qrContainer = document.getElementById('qr-container');
  const qrCaption = document.getElementById('qr-caption');
  const pixPayloadInput = document.getElementById('pix-payload');
  const pixFeedback = document.getElementById('pix-feedback');
  const amountPills = document.querySelectorAll('.amount-pill');

  function updatePix(amount) {
    const payload = buildPixPayload(amount);
    if (pixPayloadInput) pixPayloadInput.value = payload;
    if (qrContainer) qrContainer.innerHTML = QR.toSvgString(payload);
    if (qrCaption) {
      qrCaption.textContent =
        amount > 0
          ? `Escaneie no app do seu banco (R$ ${amount.toFixed(2).replace('.', ',')})`
          : 'Escaneie no app do seu banco (Valor livre)';
    }
  }

  amountPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      amountPills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      updatePix(Number(pill.dataset.amount || 0));
    });
  });

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const tmp = document.createElement('textarea');
        tmp.value = text;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      if (pixFeedback) pixFeedback.textContent = successMsg;
    } catch {
      if (pixFeedback) pixFeedback.textContent = 'Não foi possível copiar automaticamente. Selecione e copie manualmente.';
    }
  }

  document.getElementById('copy-pix-key')?.addEventListener('click', () => {
    copyText(PIX_KEY_DISPLAY, 'Chave Pix (21) 97628-2604 copiada!');
  });

  document.getElementById('copy-pix-payload')?.addEventListener('click', () => {
    if (pixPayloadInput?.value) {
      copyText(pixPayloadInput.value, 'Código Pix Copia e Cola copiado!');
    }
  });

  updatePix(0);

  // --- Formulário de Orçamento -> WhatsApp ---
  const quoteForm = document.getElementById('quote-form');
  quoteForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameEl = document.getElementById('client-name');
    const serviceEl = document.getElementById('project-type');
    const areaEl = document.getElementById('project-area');
    const notesEl = document.getElementById('project-notes');

    const errName = document.getElementById('err-name');
    const errService = document.getElementById('err-service');
    const errNotes = document.getElementById('err-notes');

    let valid = true;
    errName.textContent = '';
    errService.textContent = '';
    errNotes.textContent = '';

    if (!nameEl.value.trim()) {
      errName.textContent = 'Informe seu nome.';
      valid = false;
    }
    if (!serviceEl.value) {
      errService.textContent = 'Selecione o tipo de serviço.';
      valid = false;
    }
    if (!notesEl.value.trim()) {
      errNotes.textContent = 'Descreva brevemente o que você precisa.';
      valid = false;
    }

    if (!valid) return;

    const areaText = areaEl.value.trim() ? areaEl.value.trim() : 'Não informado';
    const message = [
      `Olá Luccas! Vim pelo site da Luccas Bomfim Engenharia.`,
      `*Nome:* ${nameEl.value.trim()}`,
      `*Serviço:* ${serviceEl.value}`,
      `*Área / Prazo:* ${areaText}`,
      `*Detalhes:* ${notesEl.value.trim()}`
    ].join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  const yearSpan = document.getElementById('current-year');
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());
})();
