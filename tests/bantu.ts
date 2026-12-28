import { expect, type Page, type TestInfo } from "@playwright/test";

/** Menyimpan tangkapan layar dan memastikan tidak ada geser mendatar. */
export async function potret(page: Page, info: TestInfo, nama: string) {
  await page.waitForTimeout(500);
  const lebih = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(lebih, `geser mendatar di ${nama}`).toBeLessThanOrEqual(0);
  await page.screenshot({ path: `test-results/potret/${info.project.name}/${nama}.png`, fullPage: true });
}

/** Meniru pindah tab: headless Chrome tidak mengubah visibilitas sendiri. */
export async function tinggalkanHalaman(page: Page, ms: number) {
  const atur = (v: boolean) =>
    page.evaluate((h) => {
      Object.defineProperty(document, "hidden", { configurable: true, get: () => h });
      document.dispatchEvent(new Event("visibilitychange"));
    }, v);
  await atur(true);
  await page.waitForTimeout(ms);
  await atur(false);
}

export async function kerjakanTugas(page: Page, info?: TestInfo) {
  await page.goto("/siswa/tugas/kantong-plastik");
  await expect(page.getByRole("button", { name: "Kunci jawaban" })).toBeDisabled();
  await page.getByRole("button", { name: "Isi dengan contoh" }).click();
  if (info) await potret(page, info, "03-jawab-dulu");
  await page.getByRole("button", { name: "Kunci jawaban" }).click();
  if (info) await potret(page, info, "04-konfirmasi-kunci");
  await page.getByRole("button", { name: "Ya, kunci jawaban" }).click();
  for (const n of [1, 2]) {
    await expect(page.getByText(`Pertanyaan ${n} dari 2`).last()).toBeVisible({ timeout: 10_000 });
    await expect(page.getByLabel("Tanggapanmu")).toBeEnabled({ timeout: 10_000 });
    await page.getByRole("button", { name: "Isi dengan contoh" }).click();
    if (info) await potret(page, info, `05-ditantang-${n}`);
    await page.getByRole("button", { name: "Kirim tanggapan" }).click();
  }
  await expect(page.getByRole("heading", { name: "Revisi jawabanmu" })).toBeVisible();
  await page.getByRole("button", { name: "Isi dengan contoh" }).click();
  if (info) await potret(page, info, "06-revisi");
  await page.getByRole("button", { name: "Simpan revisi" }).click();
  await expect(page.getByRole("heading", { name: "Jejak berpikirmu tersimpan" })).toBeVisible();
  if (info) await potret(page, info, "07-jejak");
}

export async function kerjakanUlangan(page: Page, info?: TestInfo) {
  await page.goto("/siswa/ujian/menilai-argumen");
  await page.getByRole("button", { name: "Mulai ulangan" }).click();
  await expect(page.getByText("Centang dulu")).toBeVisible();
  if (info) await potret(page, info, "08-persiapan-ujian");
  await page.getByLabel("Aku paham aturan").click();
  await page.getByRole("button", { name: "Mulai ulangan" }).click();
  await expect(page.getByText("Tanpa AI", { exact: true })).toBeVisible();
  await page.waitForTimeout(700);
  await tinggalkanHalaman(page, 2100);
  await expect(page.getByText(/Kamu meninggalkan halaman selama \d+ detik\. Ini dicatat/)).toBeVisible();
  for (let i = 1; i <= 5; i++) {
    await expect(page.getByRole("heading", { name: `Soal ${i} dari 5` })).toBeVisible();
    await page.getByRole("button", { name: "Isi dengan contoh" }).click();
    if (i === 2) {
      await page.getByRole("button", { name: "Tandai ragu" }).click();
      if (info) await potret(page, info, "09-ujian");
    }
    if (i < 5) await page.getByRole("button", { name: "Berikutnya" }).click();
  }
  await page.getByRole("button", { name: "Kumpulkan" }).last().click();
  if (info) await potret(page, info, "10-konfirmasi-kumpul");
  await page.getByRole("button", { name: "Ya, kumpulkan" }).click();
  await expect(page.getByRole("heading", { name: "Ulanganmu sudah terkumpul" })).toBeVisible();
  await page.getByRole("button", { name: "Isi dengan contoh" }).click();
  if (info) await potret(page, info, "11-penjelasan");
  await page.getByRole("button", { name: "Kirim penjelasan" }).click();
  await expect(page.getByText("Penjelasanmu sudah terkirim")).toBeVisible();
}
