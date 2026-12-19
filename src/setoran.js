'use strict';

const HARGA_PER_KG = Object.freeze({ plastik: 3000, kertas: 1500, logam: 7000 });
const BONUS_MEMBER = Object.freeze({ gold: 0.1 });

/**
 * Membuat penyimpanan setoran baru (tanpa state global).
 */
function buatBukuSetoran() {
  const daftar = [];

  function catatSetoran({ nama, jenis, beratKg, level = 'reguler' }, tanggal = new Date()) {
    const harga = HARGA_PER_KG[jenis];
    if (harga === undefined) {
      throw new Error(`Jenis sampah tidak valid: ${jenis}`);
    }
    if (!(beratKg > 0)) {
      throw new Error('Berat harus lebih dari 0');
    }
    const subtotal = harga * beratKg;
    const total = subtotal + subtotal * (BONUS_MEMBER[level] ?? 0);
    const setoran = { nama, jenis, beratKg, total, tanggal };
    daftar.push(setoran);
    return setoran;
  }

  function ringkasan() {
    return daftar.reduce(
      (hasil, s) => ({
        total: hasil.total + s.total,
        beratKg: hasil.beratKg + s.beratKg,
        jumlah: hasil.jumlah + 1,
      }),
      { total: 0, beratKg: 0, jumlah: 0 },
    );
  }

  return { catatSetoran, ringkasan, semua: () => [...daftar] };
}

module.exports = { buatBukuSetoran, HARGA_PER_KG };
