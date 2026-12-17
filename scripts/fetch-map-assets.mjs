import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve("public/images/map/pins");
fs.mkdirSync(OUT_DIR, { recursive: true });

const API = "https://mobile-legends.fandom.com/api.php";
const HEADERS = { "User-Agent": "MLBBDraftAssetSync/1.0 (local dev)" };

// Pemetaan ID node peta ke kata kunci file PNG asli di MLBB Wiki
const TARGETS = [
  { id: "gold-lane", queries: ["Gold Lane icon", "Gold_Lane"] },
  { id: "exp-lane", queries: ["EXP Lane icon", "EXP_Lane"] },
  { id: "mid-lane", queries: ["Mid Lane icon", "Mid_Lane"] },
  { id: "jungle-role", queries: ["Jungle icon", "Jungling"] },
  { id: "roam-role", queries: ["Roam icon", "Roaming"] },
  { id: "lord-pit", queries: ["Elemental Lord", "Lord icon"] },
  { id: "turtle-pit", queries: ["Turtle icon", "Sanctum Turtle"] },
  { id: "purple-buff", queries: ["Thunder Fenrir", "Purple Buff"] },
  { id: "orange-buff", queries: ["Molten Fiend", "Orange Buff"] },
  { id: "lithowanderer", queries: ["Lithowanderer"] },
  { id: "gold-crab", queries: ["Gold Crab", "Scavenger Crab"] },
  { id: "horned-lizard", queries: ["Horned Lizard", "Crammer"] },
  { id: "fire-beetle", queries: ["Fire Beetle", "Ricky"] },
  { id: "lava-golem", queries: ["Lava Golem", "Scaled Lizard"] },
  { id: "golden-turret", queries: ["Turret icon", "Outer Turret"] },
  { id: "vision-wisp", queries: ["Vision Wisp", "Cyclone Eye"] },
];

async function findOriginalImageUrl(queries) {
  for (const q of queries) {
    const searchUrl =
      `${API}?action=query&list=search&srnamespace=6&srlimit=6&format=json&srsearch=${encodeURIComponent(q)}`;
    const res = await fetch(searchUrl, { headers: HEADERS });
    if (!res.ok) continue;
    const data = await res.json();
    const hits = data?.query?.search ?? [];

    // Prioritaskan file .png / .webp (hindari screenshot lebar atau video)
    const titles = hits
      .map((h) => h.title)
      .filter((t) => /\.(png|webp)$/i.test(t) && !/banner|splash|wallpaper/i.test(t));

    if (!titles.length) continue;

    const infoUrl =
      `${API}?action=query&titles=${encodeURIComponent(titles.slice(0, 5).join("|"))}&prop=imageinfo&iiprop=url|size&format=json`;
    const infoRes = await fetch(infoUrl, { headers: HEADERS });
    if (!infoRes.ok) continue;
    const infoData = await infoRes.json();
    const pages = Object.values(infoData?.query?.pages ?? {});

    // Ambil gambar berbentuk persegi / ikon dengan resolusi terbaik (>= 64px)
    const best = pages
      .map((p) => p.imageinfo?.[0])
      .filter((img) => img?.url && img.width >= 64)
      .sort((a, b) => {
        const ratioA = Math.abs(1 - a.width / a.height);
        const ratioB = Math.abs(1 - b.width / b.height);
        if (Math.abs(ratioA - ratioB) > 0.25) return ratioA - ratioB;
        return b.width - a.width;
      })[0];

    if (best?.url) return { url: best.url, width: best.width, height: best.height };
  }
  return null;
}

async function main() {
  console.log("Menarik aset PNG HD asli dari MLBB Wiki...\n");
  for (const item of TARGETS) {
    try {
      const found = await findOriginalImageUrl(item.queries);
      if (!found) {
        console.log(`MISSING  ${item.id} (tidak ketemu otomatis)`);
        continue;
      }
      const imgRes = await fetch(found.url, { headers: HEADERS });
      if (!imgRes.ok) {
        console.log(`GAGAL    ${item.id} (HTTP ${imgRes.status})`);
        continue;
      }
      const buf = Buffer.from(await imgRes.arrayBuffer());
      const outPath = path.join(OUT_DIR, `${item.id}.png`);
      fs.writeFileSync(outPath, buf);
      console.log(`OK       ${item.id}.png (${found.width}x${found.height}px)`);
    } catch (err) {
      console.log(`ERROR    ${item.id}: ${err.message}`);
    }
  }
  console.log("\nSelesai. Cek hasilnya di public/images/map/pins/");
}

main();
