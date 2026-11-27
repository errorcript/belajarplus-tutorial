const ExcelJS = require('exceljs');

async function verifyOutput() {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile('REKAP_PENGELUARAN_BOP_TRAINER.xlsx');
  
  const ws = wb.getWorksheet('BOP HENRI & TIM');
  console.log(`=== TAB: ${ws.name} ===`);
  
  let totalMasuk = 0;
  let totalKeluar = 0;

  for (let r = 2; r <= ws.rowCount - 1; r++) {
    const row = ws.getRow(r);
    const tgl = row.getCell(1).value || '';
    const ket = row.getCell(2).value || '';
    const masuk = Number(row.getCell(5).value) || 0;
    const keluar = Number(row.getCell(6).value) || 0;
    const pj = row.getCell(9).value || '';
    totalMasuk += masuk;
    totalKeluar += keluar;
    console.log(`[R${r}] ${tgl.padEnd(10)} | ${ket.padEnd(32)} | Masuk: ${String(masuk).padStart(8)} | Keluar: ${String(keluar).padStart(8)} | PJ: ${pj}`);
  }

  console.log(`\n------------------------------------------------`);
  console.log(`TOTAL MASUK DANA DINAS : Rp ${totalMasuk.toLocaleString('id-ID')}`);
  console.log(`TOTAL KELUAR DINAS     : Rp ${totalKeluar.toLocaleString('id-ID')}`);
  console.log(`POSISI NET SALDO       : Rp ${(totalMasuk - totalKeluar).toLocaleString('id-ID')} (${totalMasuk - totalKeluar < 0 ? 'NOMBOK / HARUS DIREIMBURSE KANTOR' : 'SURPLUS'})`);
}

verifyOutput().catch(console.error);
