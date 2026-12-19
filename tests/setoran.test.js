'use strict';
const { buatBukuSetoran } = require('../src/setoran');

describe('buatBukuSetoran', () => {
  test('mencatat setoran reguler', () => {
    const buku = buatBukuSetoran();
    const s = buku.catatSetoran({ nama: 'Ani', jenis: 'plastik', beratKg: 2 });
    expect(s.total).toBe(6000);
  });

  test('memberi bonus 10% untuk member gold', () => {
    const buku = buatBukuSetoran();
    const s = buku.catatSetoran({ nama: 'Budi', jenis: 'logam', beratKg: 1, level: 'gold' });
    expect(s.total).toBeCloseTo(7700);
  });

  test.each([
    [{ nama: 'C', jenis: 'kaca', beratKg: 1 }, 'Jenis sampah tidak valid'],
    [{ nama: 'C', jenis: 'kertas', beratKg: 0 }, 'Berat harus lebih dari 0'],
  ])('menolak input tidak valid %#', (input, pesan) => {
    const buku = buatBukuSetoran();
    expect(() => buku.catatSetoran(input)).toThrow(pesan);
  });

  test('ringkasan menjumlahkan total, berat, dan jumlah setoran', () => {
    const buku = buatBukuSetoran();
    buku.catatSetoran({ nama: 'A', jenis: 'kertas', beratKg: 2 });
    buku.catatSetoran({ nama: 'B', jenis: 'plastik', beratKg: 1 });
    expect(buku.ringkasan()).toEqual({ total: 6000, beratKg: 3, jumlah: 2 });
    expect(buku.semua()).toHaveLength(2);
  });
});
