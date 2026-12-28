/**
 * Membuat gambar untuk esai (/screenshots) dan cuplikan beranda (/public/images/layar-*.png)
 * dari layar yang sebenarnya. Jalankan server lebih dulu, lalu:
 *   node scripts/tangkapan-layar.mjs [http://localhost:3000]
 */
import { chromium } from "@playwright/test";

const alamat = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch({ channel: "chrome" });

async function buka(viewport, skala = 2) {
  const konteks = await browser.newContext({
    baseURL: alamat, viewport, deviceScaleFactor: skala, reducedMotion: "reduce", locale: "id-ID", timezoneId: "Asia/Jakarta",
  });
  konteks.setDefaultTimeout(12_000);
  const page = await konteks.newPage();
  await page.goto("/siswa");
  await page.getByRole("button", { name: "Tutup panduan demo" }).click();
  return page;
}
const rapikan = (page) =>
  page.addStyleTag({ content: "nextjs-portal{display:none!important} *{caret-color:transparent!important}" }).then(() => page.waitForTimeout(400));
const klik = (page, nama) => page.getByRole("button", { name: nama }).last().click();

async function sampaiTanya(page) {
  await page.goto("/siswa/tugas/kantong-plastik");
  await klik(page, "Isi dengan contoh");
  await klik(page, "Kunci jawaban");
  await klik(page, "Ya, kunci jawaban");
  await page.getByText("Pertanyaan 1 dari 2").waitFor();
}
async function tanggapi(page, n) {
  await page.getByText(`Pertanyaan ${n} dari 2`).first().waitFor();
  await page.getByLabel("Tanggapanmu").waitFor();
  await klik(page, "Isi dengan contoh");
  await klik(page, "Kirim tanggapan");
}

async function belajarLaluGuru() {
  const page = await buka({ width: 1280, height: 720 });
  await sampaiTanya(page);
  await tanggapi(page, 1);
  await tanggapi(page, 2);
  await page.getByRole("heading", { name: "Revisi jawabanmu" }).waitFor();
  await klik(page, "Isi dengan contoh");
  await rapikan(page);
  await page.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0); });
  await page.screenshot({ path: "screenshots/gambar-2-ruang-belajar.png" });
  await klik(page, "Simpan revisi");
  await page.getByRole("heading", { name: "Jejak berpikirmu tersimpan" }).waitFor();
  await page.goto("/guru");
  await page.getByRole("heading", { name: "Alya Rahmadani" }).waitFor();
  await rapikan(page);
  await page.screenshot({ path: "screenshots/gambar-4-dasbor-guru.png" });
  await page.screenshot({ path: "public/images/layar-guru.png" });
}

async function ujian() {
  const page = await buka({ width: 1280, height: 720 });
  await page.goto("/siswa/ujian/menilai-argumen");
  await page.getByLabel("Aku paham aturan").click();
  await klik(page, "Mulai ulangan");
  await page.getByText("Tanpa AI", { exact: true }).waitFor();
  await page.waitForTimeout(1000);
  const sembunyi = (v) => page.evaluate((h) => {
    Object.defineProperty(document, "hidden", { configurable: true, get: () => h });
    document.dispatchEvent(new Event("visibilitychange"));
  }, v);
  await sembunyi(true);
  await page.waitForTimeout(12_000);
  await sembunyi(false);
  await page.getByText(/Kamu meninggalkan halaman selama/).waitFor();
  await klik(page, "Isi dengan contoh");
  await rapikan(page);
  await page.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0); });
  await page.screenshot({ path: "screenshots/gambar-3-mode-ujian.png" });
}

async function ponsel() {
  const page = await buka({ width: 390, height: 780 });
  await sampaiTanya(page);
  await page.getByLabel("Tanggapanmu").waitFor();
  await klik(page, "Isi dengan contoh");
  await rapikan(page);
  await page.evaluate(() => { document.activeElement?.blur(); scrollTo(0, 0); });
  await page.screenshot({ path: "public/images/layar-siswa.png" });
}

await Promise.all([belajarLaluGuru(), ujian(), ponsel()]);
await browser.close();
console.log("Selesai: screenshots/ dan public/images/layar-*.png");
