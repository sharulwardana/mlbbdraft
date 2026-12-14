import fs from "node:fs";
import path from "node:path";

const DETAIL_URL = "https://api.gms.moontontech.com/api/gms/source/2669606/2756564";
const DIR_LANES = path.resolve("public/images/lanes");
const SYNC_PATH = path.resolve("src/data/official-sync.json");

function mapLane(title) {
    const s = String(title || "").toLowerCase();
    if (s.includes("gold") || s.includes("emas")) return "gold";
    if (s.includes("exp")) return "exp";
    if (s.includes("mid") || s.includes("tengah")) return "mid";
    if (s.includes("jungl") || s.includes("hutan")) return "jungle";
    if (s.includes("roam")) return "roam";
    return null;
}

function detectExt(buf, contentType = "") {
    const ct = contentType.toLowerCase();
    const headText = buf.slice(0, 120).toString("utf8").trim().toLowerCase();

    if (ct.includes("svg") || headText.includes("<svg")) return "svg";
    // PNG magic bytes: 89 50 4E 47
    if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "png";
    // WebP magic bytes: RIFF....WEBP
    if (buf.slice(0, 4).toString("ascii") === "RIFF" && buf.slice(8, 12).toString("ascii") === "WEBP") return "webp";
    // JPEG magic bytes: FF D8 FF
    if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
    return null;
}

async function main() {
    const res = await fetch(DETAIL_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-lang": "id",
            Origin: "https://www.mobilelegends.com",
            Referer: "https://www.mobilelegends.com/",
            "User-Agent": "Mozilla/5.0",
        },
        body: JSON.stringify({ pageSize: 40, pageIndex: 1, filters: [], sorts: [], object: [] }),
    });

    const json = await res.json();
    const records = json?.data?.records ?? [];
    const laneUrls = {};

    for (const rec of records) {
        const h = rec?.data?.hero?.data ?? rec?.data ?? {};
        for (const r of h.roadsort ?? []) {
            const rd = r?.data ?? r;
            const key = mapLane(rd?.road_sort_title ?? rd?.title);
            const url = rd?.road_sort_icon ?? rd?.icon;
            if (key && url && !laneUrls[key]) {
                laneUrls[key] = url;
            }
        }
    }

    // Bersihkan file lane lama yang rusak/salah ekstensi
    fs.mkdirSync(DIR_LANES, { recursive: true });
    for (const f of fs.readdirSync(DIR_LANES)) {
        fs.unlinkSync(path.join(DIR_LANES, f));
    }

    const verifiedLanes = {};

    for (const [role, url] of Object.entries(laneUrls)) {
        const imgRes = await fetch(url, {
            headers: { Referer: "https://www.mobilelegends.com/", "User-Agent": "Mozilla/5.0" },
        });
        const ct = imgRes.headers.get("content-type") || "";
        const buf = Buffer.from(await imgRes.arrayBuffer());
        const ext = detectExt(buf, ct);

        if (!imgRes.ok || !ext) {
            console.warn(`[SKIP] ${role}: status=${imgRes.status}, content-type=${ct}, url=${url}`);
            continue;
        }

        const outFile = path.join(DIR_LANES, `${role}.${ext}`);
        fs.writeFileSync(outFile, buf);
        verifiedLanes[role] = `/images/lanes/${role}.${ext}`;
        console.log(`[OK]   ${role} -> /images/lanes/${role}.${ext} (${buf.length} bytes, ${ct})`);
    }

    const syncData = JSON.parse(fs.readFileSync(SYNC_PATH, "utf8"));
    syncData.lanes = verifiedLanes;
    fs.writeFileSync(SYNC_PATH, JSON.stringify(syncData, null, 2), "utf8");
    console.log(`\nSelesai! ${Object.keys(verifiedLanes).length}/5 logo lane valid tersimpan.`);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});