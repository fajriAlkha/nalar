import { expect, test } from "@playwright/test";
import { kerjakanTugas, kerjakanUlangan, potret } from "./bantu";

test("alur siswa lalu guru dari awal sampai akhir", async ({ page }, info) => {
  test.setTimeout(90_000);
  const galat: string[] = [];
  page.on("pageerror", (e) => galat.push(e.message));

  /* Sisi siswa */
  await page.goto("/demo");
  await potret(page, info, "01-pilih-peran");
  await page.getByRole("link", { name: /Sebagai siswa/ }).click();
  await expect(page.getByRole("heading", { name: "Halo, Alya" })).toBeVisible();
  await potret(page, info, "02-beranda-siswa");
  await kerjakanTugas(page, info);
  await kerjakanUlangan(page, info);

  await page.goto("/siswa/perbaiki/teks-argumentasi");
  await potret(page, info, "12-perbaiki-lihat");
  await page.getByRole("button", { name: "Mulai berlatih" }).click();
  await page.getByRole("button", { name: "Isi dengan contoh" }).click();
  await potret(page, info, "13-perbaiki-latihan");
  await page.getByRole("button", { name: "Lanjut ke ulangan kedua" }).click();
  await page.getByLabel("Aku paham aturan").click();
  await page.getByRole("button", { name: "Mulai ulangan kedua" }).click();
  await page.getByRole("button", { name: "Isi dengan contoh" }).click();
  await page.getByRole("button", { name: "Berikutnya" }).click();
  await page.getByRole("button", { name: "Isi dengan contoh" }).click();
  await page.getByRole("button", { name: "Kumpulkan" }).last().click();
  await page.getByRole("button", { name: "Ya, kumpulkan" }).click();
  await expect(page.getByRole("heading", { name: "Terima kasih sudah mencoba lagi" })).toBeVisible();
  await potret(page, info, "14-perbaiki-hasil");
  await page.goto("/siswa");
  await potret(page, info, "15-siswa-selesai");

  /* Sisi guru: hasil Alya harus sudah masuk */
  await page.getByRole("link", { name: "Lihat dari sisi guru" }).first().click();
  await expect(page.getByRole("heading", { name: "Yang perlu dilakukan sekarang" })).toBeVisible();
  await expect(page.getByText("8 siap ditanya")).toBeVisible();
  await expect(page.getByText("Tinjau 4 catatan ujian")).toBeVisible();
  await potret(page, info, "20-dasbor");

  await page.goto("/guru/siswa/alya-rahmadani");
  await expect(page.locator("del", { hasText: "adalah solusi terbaik untuk" })).toBeVisible();
  await expect(page.locator("ins", { hasText: "membantu mengurangi" })).toBeVisible();
  await expect(page.getByText("sampah di kotaku.", { exact: false }).first()).toBeVisible();
  await potret(page, info, "21-detail-siswa");
  await page.getByRole("link", { name: "Tanya siswa ini" }).click();

  await expect(page.getByRole("heading", { level: 1, name: "Alya Rahmadani" })).toBeVisible();
  const tanya = page.locator("section[aria-labelledby=tanya] > p");
  const pertama = await tanya.textContent();
  await page.getByRole("button", { name: "Ganti pertanyaan" }).click();
  await expect(tanya).not.toHaveText(pertama!);
  await page.getByRole("radio", { name: "Lanjut", exact: true }).click();
  await page.getByRole("button", { name: "Mulai", exact: true }).click();
  await expect(page.getByRole("button", { name: "Simpan dan lanjut" })).toBeDisabled();
  await page.getByRole("radio", { name: /Memahami sebagian/ }).click();
  await page.getByLabel("Catatan singkat").fill("Perlu contoh lain tentang dampaknya.");
  await potret(page, info, "22-verifikasi");
  await page.getByRole("button", { name: "Simpan dan lanjut" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Nabila Azzahra" })).toBeVisible();
  await expect(page.getByText("1 dari 8 selesai")).toBeVisible();

  await page.goto("/guru/catatan");
  const alya = page.getByRole("listitem").filter({ has: page.getByRole("heading", { name: "Alya Rahmadani" }) });
  await expect(alya.getByText(/Meninggalkan halaman selama/)).toBeVisible();
  await expect(alya.locator("blockquote")).toBeVisible();
  await alya.getByRole("button", { name: "Perlu bicara dengan siswa" }).click();
  await alya.getByRole("button", { name: "Ubah keputusan" }).click();
  await alya.getByRole("button", { name: "Tidak masalah" }).click();
  await expect(page.getByText("3 menunggu keputusan")).toBeVisible();
  await page.getByRole("button", { name: "Tambah waktu 5 menit" }).click();
  await expect(page.getByRole("button", { name: "Tambah 5 menit" })).toBeDisabled();
  await page.getByLabel("Alasan").fill("Listrik sempat padam");
  await page.getByRole("button", { name: "Tambah 5 menit" }).click();
  await expect(page.getByText("Sudah ditambah 5 menit")).toBeVisible();
  await potret(page, info, "23-catatan");

  await page.goto("/guru/perbaikan");
  await page.getByRole("button", { name: "Buka ulangan kedua untuk Alya Rahmadani" }).click();
  // Alya masuk daftar karena hasil lisan "Memahami sebagian"; bagiannya dipilih guru.
  const kirim = page.getByRole("dialog").getByRole("button", { name: "Buka ulangan kedua" });
  for (const kotak of await page.getByRole("checkbox").all()) if (await kotak.isChecked()) await kotak.click();
  await expect(kirim).toBeDisabled();
  await page.getByRole("checkbox", { name: "Melihat dampak" }).click();
  await potret(page, info, "24-dialog-perbaikan");
  await kirim.click();
  await expect(page.getByRole("region", { name: "Sudah dibuka, menunggu siswa" }).getByText("Alya Rahmadani")).toBeVisible();
  await potret(page, info, "25-perbaikan");

  await page.goto("/guru");
  for (const teks of [
    "Membuka ulangan kedua untuk Alya Rahmadani",
    "Menambah waktu ulangan 5 menit untuk seluruh kelas. Alasan: Listrik sempat padam",
    "Mengubah keputusan catatan Alya Rahmadani dari “Perlu bicara dengan siswa” menjadi “Tidak masalah”",
  ])
    await expect(page.getByText(teks).first()).toBeVisible();
  await expect(page.getByText("Alur guru selesai.")).toBeVisible();
  await potret(page, info, "26-dasbor-akhir");

  /* Kembali ke siswa: hasil keputusan guru terlihat */
  await page.goto("/siswa");
  await expect(page.getByText("Memahami sebagian")).toBeVisible();
  await expect(page.getByText("Ulangan kedua: Menilai Argumen")).toBeVisible();
  expect(galat).toEqual([]);
});
