/* Simulasi untuk portofolio. Data contoh hanya hidup selama dialog dibuka.
   Tidak ada koneksi wallet, transaksi, atau data siswa asli. */
const projectDemos = (() => {
  'use strict';

  function wallet(root) {
    const networks = {
      mainnet: { balance: '1,24 ETH', gas: '12 Gwei', tokens: '120 USDC · 45 DAI' },
      sepolia: { balance: '0,36 ETH uji', gas: '3 Gwei', tokens: 'Daftar token hanya tersedia di Mainnet.' }
    };
    root.innerHTML = `
      <h3>Simulasi jaringan</h3>
      <p>Ganti jaringan untuk melihat perubahan data contoh.</p>
      <div class="switch" role="group" aria-label="Jaringan contoh">
        <button type="button" data-network="mainnet" aria-pressed="true">Mainnet</button>
        <button type="button" data-network="sepolia" aria-pressed="false">Sepolia</button>
      </div>
      <dl class="network" aria-live="polite">
        <div><dt>Saldo</dt><dd></dd></div>
        <div><dt>Harga gas</dt><dd></dd></div>
        <div><dt>Token ERC-20</dt><dd></dd></div>
      </dl>`;
    function display(key) {
      const { balance, gas, tokens } = networks[key];
      const cells = root.querySelectorAll('dd');
      [balance, gas, tokens].forEach((value, index) => { cells[index].textContent = value; });
      root.querySelectorAll('button').forEach(button =>
        button.setAttribute('aria-pressed', String(button.dataset.network === key)));
    }
    display('mainnet');
    root.addEventListener('click', event => {
      const key = event.target.dataset.network;
      if (key) display(key);
    });
  }

  function vault(root) {
    root.innerHTML = `
      <h3>Simulasi masa kunci</h3>
      <p>Saldo contoh 1 ETH terkunci selama 7 hari. Geser waktu, lalu coba tarik saldo.</p>
      <label class="day-label" for="day">Hari ke-<output id="day-value" for="day">3</output></label>
      <input id="day" type="range" min="0" max="10" value="3">
      <div class="scale"><span>Hari 0</span><span>Hari 10</span></div>
      <div class="vault-action">
        <button type="button" class="button">Coba tarik</button>
        <p role="status" class="result"></p>
      </div>`;
    const input = root.querySelector('input');
    const day = root.querySelector('output');
    const message = root.querySelector('.result');
    const attempt = root.querySelector('button');
    function refresh() {
      const left = 7 - Number(input.value);
      day.value = input.value;
      input.setAttribute('aria-valuetext', 'Hari ke-' + input.value);
      message.textContent = left > 0 ? `Terkunci ${left} hari lagi.` : 'Masa kunci selesai.';
    }
    input.addEventListener('input', refresh);
    attempt.addEventListener('click', () => {
      if (input.disabled) {
        input.disabled = false;
        input.value = '3';
        attempt.textContent = 'Coba tarik';
        refresh();
      } else if (Number(input.value) < 7) {
        message.textContent = 'Ditolak. Saldo baru bisa ditarik mulai hari ke-7.';
      } else {
        input.disabled = true;
        message.textContent = 'Berhasil. Saldo simulasi kini 0 ETH.';
        attempt.textContent = 'Ulangi';
      }
    });
    refresh();
  }

  // Alur nilai seri disederhanakan dari rank() pada model Seleksa.
  function seleksa(root) {
    const candidates = [
      { label: 'Siswa A', score: 5 },
      { label: 'Siswa B', score: 4.86 },
      { label: 'Siswa C', score: 4.86 }
    ];
    const display = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2 });
    root.innerHTML = `
      <h3>Nilai seri di batas kuota</h3>
      <p>Ubah kuota beasiswa untuk melihat hasil tiga siswa fiktif.</p>
      <div class="switch quota" role="group" aria-label="Kuota contoh">
        <button type="button" data-limit="1">1 tempat</button>
        <button type="button" data-limit="2">2 tempat</button>
        <button type="button" data-limit="3">3 tempat</button>
      </div>
      <table class="results">
        <thead><tr><th>Siswa</th><th>Nilai</th><th>Status</th></tr></thead>
        <tbody></tbody>
      </table>
      <p class="decision" role="status"></p>`;
    function show(quota) {
      const cutoff = candidates[quota - 1].score;
      const split = candidates[quota]?.score === cutoff;
      root.querySelectorAll('[data-limit]').forEach(button => {
        button.setAttribute('aria-pressed', String(Number(button.dataset.limit) === quota));
      });
      root.querySelector('tbody').innerHTML = candidates.map(({ label, score }) => {
        const review = split && score === cutoff;
        const status = review ? 'Tinjau seri' : score >= cutoff ? 'Rekomendasi' : 'Cadangan';
        return '<tr><th scope="row">' + label + '</th><td>' + display.format(score) +
          '</td><td class="' + (review ? 'review' : '') + '">' + status + '</td></tr>';
      }).join('');
      root.querySelector('.decision').textContent = {
        1: 'Hanya A yang masuk kuota. Nilai B dan C sama, tetapi keduanya berada di luar kuota.',
        2: 'B dan C mendapat nilai yang sama untuk satu tempat tersisa. Panitia perlu meninjau keduanya.',
        3: 'Kuota cukup untuk ketiganya. Keputusan akhir tetap di tangan panitia.'
      }[quota];
    }
    root.addEventListener('click', event => {
      const choice = event.target.closest('button[data-limit]');
      if (choice) show(Number(choice.dataset.limit));
    });
    show(2);
  }

  return { wallet, vault, seleksa };
})();
