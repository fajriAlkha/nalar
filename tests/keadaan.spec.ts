import { expect, test } from "@playwright/test";
import { potret } from "./bantu";

const TUGAS = "/siswa/tugas/kantong-plastik";

async function kunci(page: import("@playwright/test").Page) {
  await page.goto(TUGAS);
  await page.getByRole("button", { name: "Isi dengan contoh" }).click();
  await page.getByRole("button", { name: "Kunci jawaban" }).click();
  await page.getByRole("button", { name: "Ya, kunci jawaban" }).click();
}

test("AI terputus: pertanyaan contoh tetap muncul", async ({ page }) => {
  await page.route("**/api/tanya", (r) => r.abort());
  await kunci(page);
  await expect(page.getByText("Pertanyaan contoh")).toBeVisible();
  await expect(page.getByText(/Dibandingkan dengan cara apa saja/)).toBeVisible();
});

test("AI menggantung: cadangan muncul setelah 8 detik", async ({ page }) => {
  await page.route("**/api/tanya", () => {}); // tidak pernah dijawab
  await kunci(page);
  await expect(page.getByText("Pertanyaan contoh")).toBeVisible({ timeout: 9_500 });
});

test("AI membalas ngawur: ditolak dan diganti cadangan", async ({ page }) => {
  await page.route("**/api/tanya", (r) =>
    r.fulfill({ json: { aspek: "bukti", pertanyaan: "Jawabannya adalah kantong kain. Nilaimu 80.", sumber: "ai" } }),
  );
  await kunci(page);
  await expect(page.getByText("Pertanyaan contoh")).toBeVisible();
  await expect(page.getByText("Nilaimu 80")).toHaveCount(0);
});

test("isian bertahan setelah halaman dimuat ulang, jawaban terkunci tetap terkunci", async ({ page }) => {
  await page.goto(TUGAS);
  await page.getByLabel("Klaim").fill("Pendapatku sendiri.");
  await page.reload();
  await expect(page.getByLabel("Klaim")).toHaveValue("Pendapatku sendiri.");
  await kunci(page);
  await expect(page.getByText(/Terkunci \d/).first()).toBeVisible();
  await page.reload();
  await expect(page.getByText(/Terkunci \d/).first()).toBeVisible();
  await expect(page.getByLabel("Klaim")).toHaveCount(0);
});

test("sesi kelas ditutup guru: siswa tidak bisa mengunci, tab lain ikut berubah", async ({ page, context }, info) => {
  await page.goto(TUGAS);
  await page.getByRole("button", { name: "Isi dengan contoh" }).click();
  await expect(page.getByRole("button", { name: "Kunci jawaban" })).toBeEnabled();
  const guru = await context.newPage();
  await guru.goto("/guru");
  await guru.getByRole("switch").click();
  await expect(guru.getByText("Menutup sesi kelas XI-3")).toBeVisible();
  await expect(page.getByRole("button", { name: "Kunci jawaban" })).not.toBeEnabled();
  await potret(page, info, "30-sesi-tertutup");
  await guru.goto("/guru/siswa/alya-rahmadani");
  await expect(guru.getByRole("heading", { name: "Jawaban awal belum dikunci" })).toBeVisible();
  await expect(guru.getByText("Larangan kantong plastik adalah solusi terbaik untuk")).toHaveCount(0);
  await potret(guru, info, "31-belum-dikunci");
});

test("ulangi demo mengembalikan data awal", async ({ page }) => {
  await kunci(page);
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("menuitem", { name: "Ulangi demo" }).click();
  await page.getByRole("button", { name: "Ya, ulangi demo" }).click();
  await expect(page).toHaveURL(/\/demo$/);
  await page.goto(TUGAS);
  await expect(page.getByLabel("Klaim")).toHaveValue("");
});

test("route menolak masukan yang salah atau terlalu panjang", async ({ request }) => {
  const kirim = (data: unknown) => request.post("/api/tanya", { data }).then((r) => r.status());
  const sah = { soal: "Soal?", jawaban: { klaim: "Aku setuju.", alasan: "", bukti: "" }, putaran: [] };
  expect(await kirim(sah)).toBe(200);
  expect(await kirim({ ...sah, jawaban: { klaim: "" } })).toBe(400);
  expect(await kirim({ ...sah, jawaban: { ...sah.jawaban, klaim: "a".repeat(801) } })).toBe(400);
  expect(await kirim({ ...sah, soal: "a".repeat(9000) })).toBe(413);
});

test("semua halaman muat di lebar 360 sampai 1440 tanpa geser mendatar", async ({ page }, info) => {
  test.skip(info.project.name !== "laptop-1440", "cukup sekali");
  const halaman = ["/", "/demo", "/siswa", TUGAS, "/siswa/ujian/menilai-argumen", "/siswa/perbaiki/teks-argumentasi", "/guru", "/guru/siswa/nabila-azzahra", "/guru/verifikasi", "/guru/catatan", "/guru/perbaikan"];
  for (const h of halaman) {
    await page.goto(h);
    await expect(page.locator("h1")).toBeVisible();
    for (const lebar of [360, 768, 1024, 1280, 1440]) {
      await page.setViewportSize({ width: lebar, height: 800 });
      const lebih = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(lebih, `${h} di ${lebar}px`).toBeLessThanOrEqual(0);
    }
  }
});

test("halaman yang tidak ada memberi jalan kembali", async ({ page }) => {
  await page.goto("/tidak-ada");
  await expect(page.getByRole("link", { name: /beranda/i }).first()).toBeVisible();
});

test("tombol demo melayang selalu terlihat, lalu menghilang di ajakan akhir", async ({ page }) => {
  await page.goto("/");
  const tombol = page.getByRole("link", { name: "Buka demo" });
  await expect(tombol).toBeInViewport();
  await page.locator("section[aria-label='Untuk siswa dan untuk guru']").scrollIntoViewIfNeeded();
  await expect(tombol).toBeInViewport();
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect(tombol).toBeHidden();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(tombol).toBeVisible();
  // Tombolnya terus bergerak, jadi klik lewat mouse seperti orang, bukan tombol.click() yang menunggu diam.
  const k = (await tombol.boundingBox())!;
  await page.mouse.click(k.x + k.width / 2, k.y + k.height / 2);
  await expect(page).toHaveURL(/\/demo$/);
});
