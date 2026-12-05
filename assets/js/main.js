// Theme preference: saved locally on this browser.
    (() => {
      const root = document.documentElement;
      let saved = null;
      try { saved = localStorage.getItem('csg-lab-theme'); } catch (e) {}
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initial = saved || (prefersDark ? 'dark' : 'light');
      root.dataset.theme = initial;
      const button = document.getElementById('themeToggle');
      const icon = document.getElementById('themeIcon');
      const label = document.getElementById('themeLabel');
      const sync = () => {
        const dark = root.dataset.theme === 'dark';
        icon.textContent = dark ? '☀' : '☾';
        label.textContent = dark ? 'Light mode' : 'Dark mode';
        button.setAttribute('aria-pressed', String(dark));
        button.setAttribute('aria-label', dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
      };
      sync();
      button.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('csg-lab-theme', root.dataset.theme); } catch (e) {}
        sync();
      });
    })();


    // Navigasi mobile
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    menuToggle.addEventListener('click', () => {
      const opened = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(opened));
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));

    // Video Google Drive dipasang secara permanen pada iframe di index.html.

    // Simulasi aturan produksi aAb -> aXYb
    let productionStep = 0;
    const productionDisplay = document.getElementById('productionDisplay');
    const productionStatus = document.getElementById('productionStatus');
    function renderProduction() {
      const chars = productionStep === 0
        ? [{t:'a'},{t:'A',c:'focus'},{t:'b'}]
        : [{t:'a'},{t:'X',c:'changed'},{t:'Y',c:'changed'},{t:'b'}];
      productionDisplay.replaceChildren(...chars.map(item => {
        const span = document.createElement('span');
        span.className = `char ${item.c || ''}`;
        span.textContent = item.t;
        return span;
      }));
      productionStatus.textContent = productionStep === 0
        ? 'String awal: aAb. Simbol A berada di antara a dan b.'
        : 'Selesai: A diganti menjadi XY, sementara konteks a dan b tetap.';
      document.getElementById('productionNext').textContent = productionStep === 0 ? 'Terapkan aturan →' : 'Selesai ✓';
    }
    document.getElementById('productionNext').addEventListener('click', () => {
      productionStep = 1; renderProduction();
    });
    document.getElementById('productionReset').addEventListener('click', () => {
      productionStep = 0; renderProduction();
    });
    renderProduction();

    // Simulasi pita LBA dengan penanda batas.
    const tapeSymbols = ['⊢','a','a','b','b','c','c','⊣'];
    let headPosition = 0;
    let lbaTimer = null;
    const tapeEl = document.getElementById('lbaTape');
    const readout = document.getElementById('lbaReadout');
    function renderTape() {
      tapeEl.replaceChildren(...tapeSymbols.map((symbol, index) => {
        const cell = document.createElement('div');
        cell.className = `tape-cell ${index === 0 || index === tapeSymbols.length - 1 ? 'boundary' : ''} ${index === headPosition ? 'head' : ''}`;
        cell.textContent = symbol;
        return cell;
      }));
      const isBoundary = headPosition === 0 || headPosition === tapeSymbols.length - 1;
      readout.textContent = `Kepala berada pada sel ${headPosition + 1} dari ${tapeSymbols.length}${isBoundary ? ' (penanda batas)' : ` dan membaca simbol “${tapeSymbols[headPosition]}”`}.`;
    }
    function stopTape() {
      if (lbaTimer) clearInterval(lbaTimer);
      lbaTimer = null;
      document.getElementById('lbaAuto').textContent = '▶ Putar otomatis';
    }
    function advanceTape() {
      if (headPosition >= tapeSymbols.length - 1) {
        stopTape();
        readout.textContent = 'Kepala mencapai batas kanan. Pergerakan dihentikan di dalam ruang pita.';
        return false;
      }
      headPosition += 1;
      renderTape();
      if (headPosition === tapeSymbols.length - 1) {
        readout.textContent = 'Kepala mencapai batas kanan. Ruang pita tetap terbatas.';
        stopTape();
        return false;
      }
      return true;
    }
    document.getElementById('lbaNext').addEventListener('click', () => { stopTape(); advanceTape(); });
    document.getElementById('lbaReset').addEventListener('click', () => { stopTape(); headPosition = 0; renderTape(); });
    document.getElementById('lbaAuto').addEventListener('click', () => {
      if (lbaTimer) { stopTape(); return; }
      if (headPosition >= tapeSymbols.length - 1) headPosition = 0;
      renderTape();
      document.getElementById('lbaAuto').textContent = 'Ⅱ Jeda';
      lbaTimer = setInterval(advanceTape, 720);
    });
    renderTape();

    // Kuis 3 pertanyaan
    const questions = [
      { q:'Apa ciri penting Context Sensitive Grammar?', options:['Setiap aturan hanya memiliki satu terminal di sisi kanan.','Penggantian simbol dapat bergantung pada konteks di sekitarnya.','Semua aturan harus memiliki sisi kiri berupa satu nonterminal.'], answer:1, explanation:'Benar. Konteks di kiri dan kanan simbol dapat menentukan apakah suatu produksi berlaku.' },
      { q:'Mesin abstrak yang berhubungan dengan Context Sensitive Grammar adalah …', options:['Finite Automaton','Pushdown Automaton','Linear Bounded Automaton'], answer:2, explanation:'Benar. LBA memiliki ruang pita yang dibatasi secara linear terhadap panjang input.' },
      { q:'Apa arti aturan aAb → aXYb?', options:['A diganti menjadi XY, sedangkan konteks a dan b dipertahankan.','Semua simbol a, A, dan b dihapus.','Simbol b dipindahkan ke awal string.'], answer:0, explanation:'Tepat. Hanya A yang diganti menjadi XY; konteks a dan b dipertahankan.' },
      { q:'Apa arti sifat nonkontraktif?', options:['Panjang string hasil selalu lebih pendek.','Panjang string hasil tidak boleh lebih pendek daripada string asal.','Setiap produksi harus memiliki tepat dua simbol di kanan.'], answer:1, explanation:'Benar. Untuk produksi u → v, panjangnya harus memenuhi |u| ≤ |v|.' },
      { q:'String mana yang termasuk L = {aⁿbⁿcⁿ | n ≥ 1}?', options:['aabbcc','aabcc','abbccc'], answer:0, explanation:'Benar. aabbcc memiliki dua a, dua b, dan dua c dalam urutan yang tepat.' },
      { q:'Mengapa ruang kerja LBA disebut linear bounded?', options:['Jumlah state harus sama dengan jumlah input.','Pita kerjanya dibatasi secara linear terhadap panjang input.','Mesin hanya boleh membaca input satu kali.'], answer:1, explanation:'Benar. Ruang kerja LBA dibatasi oleh konstanta dikali panjang input.' }
    ];
    let quizIndex = 0;
    let correctAnswers = 0;
    let answered = false;
    const quizQuestion = document.getElementById('quizQuestion');
    const quizOptions = document.getElementById('quizOptions');
    const quizResult = document.getElementById('quizResult');
    const quizCheck = document.getElementById('quizCheck');
    function renderQuiz() {
      const item = questions[quizIndex];
      answered = false;
      document.getElementById('quizCount').textContent = `PERTANYAAN ${quizIndex + 1} / ${questions.length}`;
      quizQuestion.textContent = item.q;
      quizOptions.replaceChildren(...item.options.map((option, index) => {
        const label = document.createElement('label');
        label.className = 'option';
        const radio = document.createElement('input');
        radio.type = 'radio'; radio.name = 'quizOption'; radio.value = index;
        const text = document.createElement('span');
        text.textContent = option;
        label.append(radio, text);
        return label;
      }));
      quizResult.textContent = '';
      document.getElementById('quizProgress').textContent = `${correctAnswers} jawaban benar`;
      quizCheck.textContent = 'Periksa jawaban';
    }
    quizCheck.addEventListener('click', () => {
      if (quizIndex >= questions.length) {
        quizIndex = 0; correctAnswers = 0; renderQuiz(); return;
      }
      if (answered) {
        if (quizIndex < questions.length - 1) {
          quizIndex += 1; renderQuiz();
        } else {
          quizIndex = questions.length;
          quizQuestion.textContent = 'Kuis selesai!';
          quizOptions.replaceChildren();
          quizResult.textContent = `Hasil akhir: ${correctAnswers} dari ${questions.length} jawaban benar.`;
          quizResult.style.color = '#43866d';
          quizCheck.textContent = 'Ulangi kuis';
        }
        return;
      }
      const selected = document.querySelector('input[name="quizOption"]:checked');
      if (!selected) { quizResult.textContent = 'Pilih salah satu jawaban terlebih dahulu.'; quizResult.style.color = '#b08042'; return; }
      const item = questions[quizIndex];
      const isCorrect = Number(selected.value) === item.answer;
      if (isCorrect) correctAnswers++;
      quizResult.textContent = (isCorrect ? '✓ ' : '✕ Belum tepat. ') + item.explanation;
      quizResult.style.color = isCorrect ? '#43866d' : '#a36d4f';
      document.getElementById('quizProgress').textContent = `${correctAnswers} jawaban benar`;
      answered = true;
      quizCheck.textContent = quizIndex < questions.length - 1 ? 'Pertanyaan berikutnya →' : 'Lihat hasil';
    });
    renderQuiz();

    // Stepper derivasi a^3b^3c^3: seluruh langkah perantara ditampilkan.
    const derivationSteps = [
      {s:'S', rule:'Mulai dari simbol awal S.'},
      {s:'aAbc', rule:'Gunakan S → aAbc.'},
      {s:'abAc', rule:'Gunakan Ab → bA. A bergerak melewati b.'},
      {s:'abBbcc', rule:'Gunakan Ac → Bbcc. A bertemu c dan menghasilkan tambahan b serta c.'},
      {s:'aBbbcc', rule:'Gunakan bB → Bb. B mulai bergerak ke kiri.'},
      {s:'aaAbbcc', rule:'Gunakan aB → aaA. B menghasilkan satu a dan A untuk putaran berikutnya.'},
      {s:'aabAbcc', rule:'Gunakan Ab → bA.'},
      {s:'aabbAcc', rule:'Gunakan Ab → bA sekali lagi.'},
      {s:'aabbBbccc', rule:'Gunakan Ac → Bbcc. Tambahan b dan c berikutnya terbentuk.'},
      {s:'aabBbbccc', rule:'Gunakan bB → Bb.'},
      {s:'aaBbbbccc', rule:'Gunakan bB → Bb sekali lagi. B kini berada di dekat a.'},
      {s:'aaabbbccc', rule:'Gunakan aB → aa. Penanda bantu habis dan string terminal selesai.'}
    ];
    let derivationIndex = 0;
    let derivationTimer = null;
    const derivationDisplay = document.getElementById('anbncnDisplay');
    const derivationStatus = document.getElementById('anbncnStatus');
    function renderAnbncn() {
      const current = derivationSteps[derivationIndex];
      derivationDisplay.replaceChildren(...current.s.split('').map(symbol => {
        const span = document.createElement('span');
        span.className = `char ${'ABC'.includes(symbol) ? 'focus' : (derivationIndex === derivationSteps.length - 1 ? 'changed' : '')}`;
        span.textContent = symbol;
        return span;
      }));
      derivationStatus.textContent = `Langkah ${derivationIndex} dari ${derivationSteps.length - 1}. ${current.rule}`;
      document.getElementById('anbncnNext').textContent = derivationIndex === derivationSteps.length - 1 ? 'Derivasi selesai ✓' : 'Langkah berikutnya →';
    }
    function stopDerivation() {
      if (derivationTimer) clearInterval(derivationTimer);
      derivationTimer = null;
      document.getElementById('anbncnAuto').textContent = '▶ Putar otomatis';
    }
    document.getElementById('anbncnNext').addEventListener('click', () => {
      stopDerivation();
      if (derivationIndex < derivationSteps.length - 1) derivationIndex += 1;
      renderAnbncn();
    });
    document.getElementById('anbncnReset').addEventListener('click', () => {
      stopDerivation(); derivationIndex = 0; renderAnbncn();
    });
    document.getElementById('anbncnAuto').addEventListener('click', () => {
      if (derivationTimer) { stopDerivation(); return; }
      if (derivationIndex >= derivationSteps.length - 1) derivationIndex = 0;
      renderAnbncn();
      document.getElementById('anbncnAuto').textContent = 'Ⅱ Jeda';
      derivationTimer = setInterval(() => {
        if (derivationIndex >= derivationSteps.length - 1) { stopDerivation(); return; }
        derivationIndex += 1;
        renderAnbncn();
        if (derivationIndex >= derivationSteps.length - 1) stopDerivation();
      }, 1450);
    });
    renderAnbncn();

    // Pengecekan sederhana copy language: input harus berupa ww.
    document.getElementById('checkCopy').addEventListener('click', () => {
      const value = document.getElementById('copyInput').value.trim();
      const output = document.getElementById('copyOutput');
      if (!/^[ab]*$/.test(value)) {
        output.textContent = 'Gunakan hanya simbol a dan b.';
        output.style.color = '#a45f5a';
        return;
      }
      if (value.length % 2 !== 0) {
        output.textContent = 'Tidak termasuk: panjang string harus genap agar dapat dibagi menjadi dua bagian sama panjang.';
        output.style.color = '#a45f5a';
        return;
      }
      const half = value.length / 2;
      const first = value.slice(0, half);
      const second = value.slice(half);
      if (first === second) {
        output.textContent = value.length === 0
          ? 'Termasuk berdasarkan notasi slide: w = ε, sehingga ww = ε.'
          : `Diterima: "${first}" diikuti salinan yang sama "${second}".`;
        output.style.color = '#43866d';
      } else {
        output.textContent = `Tidak termasuk: bagian pertama "${first}" berbeda dari bagian kedua "${second}".`;
        output.style.color = '#a45f5a';
      }
    });

    // Efek muncul saat bagian masuk ke viewport
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
