import fs from "node:fs";
import path from "node:path";

const ENDPOINTS = {
    detail: "https://api.gms.moontontech.com/api/gms/source/2669606/2756564",
    rank: "https://api.gms.moontontech.com/api/gms/source/2669606/2756567",
    list: "https://api.gms.moontontech.com/api/gms/source/2669606/2674711",
};

const DIR_HEROES = path.resolve("public/images/heroes");
const DIR_SKILLS = path.resolve("public/images/skills");
const DIR_LANES = path.resolve("public/images/lanes");
const OUT_SYNC = path.resolve("src/data/official-sync.json");
const OUT_SYNC_SLIM = path.resolve("src/data/official-sync-slim.json");
const OUT_PORTRAITS = path.resolve("src/data/hero-portraits.ts");
const OUT_DEBUG = path.resolve("scripts/debug-api-sample.json");

function resolvePatchVersion() {
    const cliArg = process.argv.find((arg) => arg.startsWith("--patch="));
    const fromCli = cliArg ? cliArg.slice("--patch=".length).trim() : "";
    const fromEnv = (process.env.MLBB_PATCH_VERSION || "").trim();
    if (fromCli || fromEnv) {
        return { version: fromCli || fromEnv, explicit: true };
    }
    if (fs.existsSync(OUT_SYNC)) {
        try {
            const existing = JSON.parse(fs.readFileSync(OUT_SYNC, "utf8"));
            if (existing?.patchVersion) {
                return { version: String(existing.patchVersion), explicit: false };
            }
        } catch {
            // Fall through to default version.
        }
    }
    return { version: "2.2.38", explicit: false };
}

function buildSlimPayload(payload) {
    return {
        syncedAt: payload.syncedAt,
        patchVersion: payload.patchVersion,
        lanes: payload.lanes,
        heroes: (payload.heroes || []).map((h) => ({
            id: h.id,
            slug: h.slug,
            name: h.name,
            classes: h.classes,
            roles: h.roles,
            specialty: h.specialty,
            difficulty: h.difficulty,
            image: h.image,
            stats: h.stats,
            statsMythic: h.statsMythic,
            statsByRank: h.statsByRank,
            topWeakAgainst: (h.counters?.weakAgainst || [])
                .slice(0, 3)
                .map((c) => c.heroSlug),
        })),
    };
}

for (const dir of [DIR_HEROES, DIR_SKILLS, DIR_LANES]) {
    fs.mkdirSync(dir, { recursive: true });
}

function toSlug(name) {
    return String(name || "")
        .toLowerCase()
        .replace(/['’]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

function cleanText(raw) {
    if (!raw) return "";
    return String(raw)
        .replace(/<br\s*\/?>/gi, " ")
        .replace(/<[^>]+>/g, "")
        .replace(/\[[0-9A-Fa-f]{2,6}\]/g, "")
        .replace(/\[[A-Z][0-9A-Za-z](?=[A-Za-z])/g, "")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\s+/g, " ")
        .trim();
}

function mapLane(title) {
    const s = String(title || "").toLowerCase();
    if (s.includes("gold") || s.includes("emas")) return "gold";
    if (s.includes("exp")) return "exp";
    if (s.includes("mid") || s.includes("tengah")) return "mid";
    if (s.includes("jungl") || s.includes("hutan")) return "jungle";
    if (s.includes("roam")) return "roam";
    return null;
}

function mapClass(title) {
    const s = String(title || "").toLowerCase();
    if (s.includes("tank")) return "Tank";
    if (s.includes("fighter")) return "Fighter";
    if (s.includes("assassin")) return "Assassin";
    if (s.includes("mage")) return "Mage";
    if (s.includes("marksman")) return "Marksman";
    if (s.includes("support")) return "Support";
    return null;
}

function toPercent(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return null;
    const pct = n <= 1 ? n * 100 : n;
    return Number(pct.toFixed(2));
}

async function postGms(url, body, lang = "id") {
    const res = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-lang": lang,
            Origin: "https://www.mobilelegends.com",
            Referer: "https://www.mobilelegends.com/",
            "User-Agent":
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        },
        body: JSON.stringify(body),
    });
    if (!res.ok) {
        throw new Error(`HTTP ${res.status} pada ${url}`);
    }
    return res.json();
}

async function fetchAllRecords(url, filterCandidates = [[]], lang = "id") {
    for (const filters of filterCandidates) {
        const records = [];
        let pageIndex = 1;
        const pageSize = 200;

        while (pageIndex <= 5) {
            const json = await postGms(
                url,
                { pageSize, pageIndex, filters, sorts: [], object: [] },
                lang
            );
            const batch = json?.data?.records ?? [];
            if (batch.length === 0) break;
            records.push(...batch);
            const total = Number(json?.data?.total ?? batch.length);
            if (records.length >= total || batch.length < pageSize) break;
            pageIndex++;
        }

        if (records.length > 0) {
            return { records, usedFilters: filters };
        }
    }
    return { records: [], usedFilters: [] };
}

async function downloadAsset(url, destBasePath) {
    if (!url || typeof url !== "string" || !url.startsWith("http")) return null;
    const cleanUrl = url.split("?")[0].toLowerCase();
    const ext = cleanUrl.endsWith(".webp")
        ? "webp"
        : cleanUrl.endsWith(".jpg") || cleanUrl.endsWith(".jpeg")
            ? "jpg"
            : "png";

    // Prefer an already-downloaded local asset (prevents creating .jpg/.png duplicates).
    for (const existingExt of [ext, "png", "jpg", "webp"]) {
        const candidate = `${destBasePath}.${existingExt}`;
        if (fs.existsSync(candidate)) {
            return "/" + path.relative(path.resolve("public"), candidate).replace(/\\/g, "/");
        }
    }

    const fullPath = `${destBasePath}.${ext}`;
    const isSkillIcon = fullPath.includes(`${path.sep}skills${path.sep}`);
    const maxBytes = isSkillIcon ? 350 * 1024 : 2 * 1024 * 1024;

    try {
        const res = await fetch(url, {
            headers: {
                Referer: "https://www.mobilelegends.com/",
                "User-Agent": "Mozilla/5.0",
            },
        });
        if (!res.ok) return null;
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length < 100) return null;
        if (buf.length > maxBytes) {
            console.warn(
                `  [skip oversized asset] ${path.basename(fullPath)} (${(buf.length / 1024).toFixed(1)} KB > ${(maxBytes / 1024).toFixed(0)} KB)`
            );
            return null;
        }
        fs.writeFileSync(fullPath, buf);
    } catch {
        return null;
    }

    return "/" + path.relative(path.resolve("public"), fullPath).replace(/\\/g, "/");
}

async function runPool(items, concurrency, worker) {
    let idx = 0;
    const results = [];
    async function next() {
        while (idx < items.length) {
            const current = idx++;
            results[current] = await worker(items[current], current);
        }
    }
    await Promise.all(
        Array.from({ length: Math.min(concurrency, items.length) }, () => next())
    );
    return results;
}

function buildDurationCurve(subHeroes, subHeroesLast) {
    const allSamples = [...(subHeroes || []), ...(subHeroesLast || [])];
    const durationBuckets = [
        { key: "min_win_rate6_8", phase: "6-8m" },
        { key: "min_win_rate8_10", phase: "8-10m" },
        { key: "min_win_rate10_12", phase: "10-12m" },
        { key: "min_win_rate12_14", phase: "12-14m" },
        { key: "min_win_rate14_16", phase: "14-16m" },
        { key: "min_win_rate16_18", phase: "16-18m" },
        { key: "min_win_rate18_20", phase: "18-20m" },
        { key: "min_win_rate20", phase: "20m+" },
    ];
    return durationBuckets
        .map(({ key, phase }) => {
            const vals = allSamples
                .map((sh) => Number(sh?.[key]))
                .filter((v) => Number.isFinite(v) && v > 0 && v < 1);
            if (vals.length === 0) return null;
            const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
            return { phase, winRate: Number((avg * 100).toFixed(1)) };
        })
        .filter(Boolean);
}

async function main() {
    console.log("1/4 Mengambil data resmi dari API Moonton (x-lang: id)...");

    // 1. Detail Hero
    let detailRes = await fetchAllRecords(ENDPOINTS.detail, [[]], "id");
    if (detailRes.records.length === 0) {
        detailRes = await fetchAllRecords(ENDPOINTS.detail, [[]], "en");
    }
    console.log(`  - Endpoint 2756564 (Detail): ${detailRes.records.length} record`);

    // 2A. Mythical Glory+ (bigrank 9, match_type 0 = Matchups + Stats)
    const gloryRes = await fetchAllRecords(
        ENDPOINTS.rank,
        [
            [
                { field: "bigrank", operator: "eq", value: "9" },
                { field: "match_type", operator: "eq", value: "0" },
            ],
            [{ field: "bigrank", operator: "eq", value: "9" }],
        ],
        "id"
    );
    console.log(`  - Endpoint 2756567 (Glory+): ${gloryRes.records.length} record`);

    // 2B. Mythical Glory+ Synergy (bigrank 9, match_type 1 = Compatibility)
    const synergyRes = await fetchAllRecords(
        ENDPOINTS.rank,
        [
            [
                { field: "bigrank", operator: "eq", value: "9" },
                { field: "match_type", operator: "eq", value: "1" },
            ],
        ],
        "id"
    );
    console.log(`  - Endpoint 2756567 (Synergy): ${synergyRes.records.length} record`);

    // 2C. Tarik statistik live per bracket rank (Epic=5, Legend=6, Mythic=7, Honor=8)
    const fetchRankBracket = (bigrank) =>
        fetchAllRecords(
            ENDPOINTS.rank,
            [
                [
                    { field: "bigrank", operator: "eq", value: String(bigrank) },
                    { field: "match_type", operator: "eq", value: "0" },
                ],
            ],
            "id"
        );

    const [epicRes, legendRes, mythicRes, honorRes] = await Promise.all([
        fetchRankBracket(5),
        fetchRankBracket(6),
        fetchRankBracket(7),
        fetchRankBracket(8),
    ]);
    console.log(
        "  - Endpoint 2756567 (Multi-Rank): Epic=" + epicRes.records.length +
        " | Legend=" + legendRes.records.length +
        " | Mythic=" + mythicRes.records.length +
        " | Honor=" + honorRes.records.length
    );

    const parseRankStatsMap = (records) => {
        const map = new Map();
        for (const rec of records) {
            const d = rec?.data ?? {};
            const heroId = Number(d.main_heroid ?? 0);
            if (!heroId) continue;
            map.set(heroId, {
                winRate: toPercent(d.main_hero_win_rate) ?? 50.0,
                pickRate: toPercent(d.main_hero_appearance_rate) ?? 1.0,
                banRate: toPercent(d.main_hero_ban_rate) ?? 1.0,
            });
        }
        return map;
    };

    const epicById = parseRankStatsMap(epicRes.records);
    const legendById = parseRankStatsMap(legendRes.records);
    const mythicById = parseRankStatsMap(mythicRes.records);
    const honorById = parseRankStatsMap(honorRes.records);

    // Parse Glory+ Synergy map
    const synergyById = new Map();
    for (const rec of synergyRes.records) {
        const d = rec?.data ?? {};
        const heroId = Number(d.main_heroid ?? 0);
        if (!heroId) continue;
        const list = (Array.isArray(d.sub_hero) ? d.sub_hero : [])
            .filter((sh) => Number(sh.heroid) > 0)
            .slice(0, 4)
            .map((sh) => ({
                heroId: Number(sh.heroid),
                winRate: toPercent(sh.hero_win_rate) ?? 50,
                delta: toPercent(sh.increase_win_rate) ?? 0,
            }));
        synergyById.set(heroId, list);
    }

    // Parse Glory+ primary stats, matchup deltas, & duration curves
    const gloryById = new Map();
    const gloryBySlug = new Map();
    for (const rec of gloryRes.records) {
        const d = rec?.data ?? {};
        const heroId = Number(d.main_heroid ?? d.hero_id ?? d.heroid ?? 0);
        const heroName = d.main_hero?.data?.name ?? d.hero?.data?.name ?? d.name ?? "";
        const slug = toSlug(heroName);

        const winRate = toPercent(d.main_hero_win_rate ?? d.win_rate);
        const pickRate = toPercent(d.main_hero_appearance_rate ?? d.use_rate ?? d.pick_rate);
        const banRate = toPercent(d.main_hero_ban_rate ?? d.ban_rate);
        if (winRate === null && pickRate === null && banRate === null) continue;

        const subStrong = Array.isArray(d.sub_hero) ? d.sub_hero : [];
        const subWeak = Array.isArray(d.sub_hero_last) ? d.sub_hero_last : [];

        const entry = {
            heroId,
            slug,
            winRate: winRate ?? 50.0,
            pickRate: pickRate ?? 1.0,
            banRate: banRate ?? 1.0,
            portraitUrl: d.main_hero?.data?.head ?? d.hero?.data?.head ?? "",
            winRateByDuration: buildDurationCurve(subStrong, subWeak),
            strongMatchups: subStrong.slice(0, 3).map((x) => ({
                heroId: Number(x.heroid),
                delta: toPercent(x.increase_win_rate) ?? 0,
            })),
            weakMatchups: subWeak.slice(0, 3).map((x) => ({
                heroId: Number(x.heroid),
                delta: toPercent(x.increase_win_rate) ?? 0,
            })),
        };

        if (heroId > 0 && !gloryById.has(heroId)) gloryById.set(heroId, entry);
        if (slug && !gloryBySlug.has(slug)) gloryBySlug.set(slug, entry);
    }

    fs.writeFileSync(
        OUT_DEBUG,
        JSON.stringify(
            {
                detailSample: detailRes.records[0] ?? null,
                glorySample: gloryRes.records[0] ?? null,
                synergySample: synergyRes.records[0] ?? null,
            },
            null,
            2
        ),
        "utf8"
    );

    console.log(
        `2/4 Memproses ${detailRes.records.length} profil hero, skill, dan logo lane...`
    );

    const laneUrlMap = {};
    const parsedHeroes = [];
    const idToSlug = new Map();

    // Pass 1: id -> slug
    for (const rec of detailRes.records) {
        const d = rec?.data ?? {};
        const h = d.hero?.data ?? d;
        const heroId = Number(d.hero_id ?? h.heroid ?? d.heroid ?? 0);
        const name = cleanText(h.name);
        if (!name) continue;
        const slug = toSlug(name);
        if (heroId > 0) idToSlug.set(heroId, slug);
    }

    // Pass 2: Extract hero profiles
    for (const rec of detailRes.records) {
        const d = rec?.data ?? {};
        const h = d.hero?.data ?? d;
        const heroId = Number(d.hero_id ?? h.heroid ?? d.heroid ?? 0);
        const name = cleanText(h.name);
        if (!name) continue;

        const slug = toSlug(name);

        const roles = [];
        const roadSortList = Array.isArray(h.roadsort) ? h.roadsort : [];
        for (const r of roadSortList) {
            const rd = r?.data ?? r;
            const roleKey = mapLane(rd?.road_sort_title ?? rd?.title ?? r);
            const iconUrl = rd?.road_sort_icon ?? rd?.icon ?? "";
            if (roleKey) {
                if (!roles.includes(roleKey)) roles.push(roleKey);
                if (iconUrl && !laneUrlMap[roleKey]) {
                    laneUrlMap[roleKey] = iconUrl;
                }
            }
        }
        if (roles.length === 0 && Array.isArray(h.roadsortlabel)) {
            for (const lbl of h.roadsortlabel) {
                const roleKey = mapLane(lbl);
                if (roleKey && !roles.includes(roleKey)) roles.push(roleKey);
            }
        }

        const classes = [];
        const sortIdList = Array.isArray(h.sortid) ? h.sortid : [];
        for (const s of sortIdList) {
            const sd = s?.data ?? s;
            const cls = mapClass(sd?.sort_title ?? sd?.title ?? s);
            if (cls && !classes.includes(cls)) classes.push(cls);
        }
        if (classes.length === 0 && Array.isArray(h.sortlabel)) {
            for (const lbl of h.sortlabel) {
                const cls = mapClass(lbl);
                if (cls && !classes.includes(cls)) classes.push(cls);
            }
        }

        const specialty = Array.isArray(h.speciality)
            ? h.speciality.map((s) => cleanText(s)).filter(Boolean)
            : [];

        const diffRaw = Number(h.abilityshow?.[3] ?? 50);
        const difficulty = diffRaw >= 70 ? 3 : diffRaw <= 35 ? 1 : 2;

        // Ekstrak Skill grup utama + kombo/form tambahan
        const skillGroups = Array.isArray(h.heroskilllist) ? h.heroskilllist : [];
        const rawSkills = skillGroups[0]?.skilllist ?? [];
        const skills = [];

        const orderedSlots = [];
        const passiveSkill = rawSkills.find(
            (sk) =>
                !cleanText(sk["skillcd&cost"] ?? sk.skillcd) ||
                String(sk.skilltag?.[0]?.tagname ?? "")
                    .toLowerCase()
                    .includes("pasif") ||
                String(sk.skilltag?.[0]?.tagname ?? "")
                    .toLowerCase()
                    .includes("passive")
        );
        const activeSkills = rawSkills.filter((sk) => sk !== passiveSkill);

        if (passiveSkill) {
            orderedSlots.push({ slot: "Passive", raw: passiveSkill });
        }
        const EXTRA_4TH_SKILLS = new Set([
            "wings by wings",
            "moonlit waltz",
            "need backup",
            "why walk?",
        ]);
        const totalActive = activeSkills.length;
        const lastIsExtra =
            totalActive === 4 &&
            EXTRA_4TH_SKILLS.has(cleanText(activeSkills[3]?.skillname).toLowerCase());

        activeSkills.forEach((sk, i) => {
            let slotName;
            if (lastIsExtra) {
                slotName = i === 2 ? "Ultimate" : i === 3 ? "Combo" : `Skill ${i + 1}`;
            } else {
                slotName = i === totalActive - 1 ? "Ultimate" : `Skill ${i + 1}`;
            }
            orderedSlots.push({ slot: slotName, raw: sk });
        });

        // Tangkap skill kombo/mode tambahan jika jumlah skill < 4 (contoh: Hirara)
        if (orderedSlots.length < 4 && skillGroups.length > 1) {
            const seenIds = new Set(orderedSlots.map((o) => o.raw.skillid || o.raw.skillname));
            for (const extraSk of skillGroups[1]?.skilllist ?? []) {
                const key = extraSk.skillid || extraSk.skillname;
                if (seenIds.has(key)) continue;
                seenIds.add(key);
                orderedSlots.push({ slot: "Combo", raw: extraSk });
            }
        }

        for (const { slot, raw } of orderedSlots) {
            const sName = cleanText(raw.skillname);
            const sDesc = cleanText(raw.skilldesc);
            if (!sName && !sDesc) continue;
            skills.push({
                slot,
                name: sName || slot,
                cooldown: cleanText(raw["skillcd&cost"] ?? raw.skillcd) || undefined,
                usage: sDesc,
                iconUrl: raw.skillicon || "",
            });
        }

        const relation = d.relation ?? {};
        const weakDesc = cleanText(relation.weak?.desc);
        const strongDesc = cleanText(relation.strong?.desc);

        const weakAgainst = (relation.weak?.target_hero_id ?? [])
            .map((id) => idToSlug.get(Number(id)))
            .filter(Boolean)
            .map((targetSlug) => ({
                heroSlug: targetSlug,
                reason: weakDesc || `Counter alami terhadap ${name} di Ranked.`,
            }));

        const strongAgainst = (relation.strong?.target_hero_id ?? [])
            .map((id) => idToSlug.get(Number(id)))
            .filter(Boolean)
            .map((targetSlug) => ({
                heroSlug: targetSlug,
                reason: strongDesc || `${name} unggul menghadapi matchup ini.`,
            }));

        const gloryMatch = gloryById.get(heroId) ?? gloryBySlug.get(slug);
        const epicMatch = epicById.get(heroId);
        const legendMatch = legendById.get(heroId);
        const mythicMatch = mythicById.get(heroId);
        const honorMatch = honorById.get(heroId);
        const synergies = (synergyById.get(heroId) ?? [])
            .map((syn) => {
                const targetSlug = idToSlug.get(syn.heroId);
                if (!targetSlug) return null;
                return { heroSlug: targetSlug, winRate: syn.winRate, delta: syn.delta };
            })
            .filter(Boolean);

        // Fallback counter jika relation kosong dari API (pakai sub_hero Glory+)
        if (strongAgainst.length === 0 && gloryMatch?.strongMatchups?.length) {
            for (const m of gloryMatch.strongMatchups) {
                const targetSlug = idToSlug.get(m.heroId);
                if (targetSlug) {
                    strongAgainst.push({
                        heroSlug: targetSlug,
                        reason: `Win rate naik +${m.delta.toFixed(1)}% di Mythical Glory+ saat berhadapan.`,
                    });
                }
            }
        }
        if (weakAgainst.length === 0 && gloryMatch?.weakMatchups?.length) {
            for (const m of gloryMatch.weakMatchups) {
                const targetSlug = idToSlug.get(m.heroId);
                if (targetSlug) {
                    weakAgainst.push({
                        heroSlug: targetSlug,
                        reason: `Win rate turun ${m.delta.toFixed(1)}% di Mythical Glory+ saat bertemu hero ini.`,
                    });
                }
            }
        }

        const portraitUrl =
            h.squarehead ||
            h.head ||
            h.smallmap ||
            gloryMatch?.portraitUrl ||
            d.head ||
            "";

        parsedHeroes.push({
            id: heroId,
            slug,
            name,
            classes: classes.length > 0 ? classes : ["Fighter"],
            roles: roles.length > 0 ? roles : ["exp"],
            specialty,
            difficulty,
            portraitUrl,
            stats: gloryMatch
                ? {
                    winRate: gloryMatch.winRate,
                    pickRate: gloryMatch.pickRate,
                    banRate: gloryMatch.banRate,
                }
                : undefined,
            statsMythic: mythicMatch,
            statsByRank: {
                ...(epicMatch ? { epic: epicMatch } : {}),
                ...(legendMatch ? { legend: legendMatch } : {}),
                ...(mythicMatch ? { mythic: mythicMatch } : {}),
                ...(honorMatch ? { honor: honorMatch } : {}),
                ...(gloryMatch
                    ? {
                        glory: {
                            winRate: gloryMatch.winRate,
                            pickRate: gloryMatch.pickRate,
                            banRate: gloryMatch.banRate,
                        },
                    }
                    : {}),
            },
            winRateByDuration: gloryMatch?.winRateByDuration ?? [],
            synergies,
            skills,
            counters: {
                strongAgainst,
                weakAgainst,
            },
        });
    }

    console.log(
        `3/4 Mengunduh logo lane (${Object.keys(laneUrlMap).length}), portrait (${parsedHeroes.length}), dan ikon skill...`
    );

    const localLanes = {};
    for (const [roleKey, url] of Object.entries(laneUrlMap)) {
        const localPath = await downloadAsset(url, path.join(DIR_LANES, roleKey));
        if (localPath) localLanes[roleKey] = localPath;
    }

    const portraitsManifest = {};
    let portraitOk = 0;
    let skillIconOk = 0;

    await runPool(parsedHeroes, 10, async (hero) => {
        if (hero.portraitUrl) {
            const localPortrait = await downloadAsset(
                hero.portraitUrl,
                path.join(DIR_HEROES, hero.slug)
            );
            if (localPortrait) {
                hero.image = localPortrait;
                portraitsManifest[hero.slug] = localPortrait;
                portraitOk++;
            }
        }

        for (const sk of hero.skills) {
            if (sk.iconUrl) {
                const slugName = toSlug(sk.name) || "extra";
                const slotKey =
                    sk.slot === "Combo"
                        ? `combo-${slugName}`
                        : sk.slot.toLowerCase().replace(/\s+/g, "-");
                const localSkill = await downloadAsset(
                    sk.iconUrl,
                    path.join(DIR_SKILLS, `${hero.slug}-${slotKey}`)
                );
                if (localSkill) {
                    sk.icon = localSkill;
                    skillIconOk++;
                }
            }
            delete sk.iconUrl;
        }

        delete hero.portraitUrl;
    });

    const { version: patchVersion, explicit: patchExplicit } = resolvePatchVersion();

    const payload = {
        syncedAt: new Date().toISOString(),
        patchVersion,
        lanes: localLanes,
        heroes: parsedHeroes.sort((a, b) => a.id - b.id),
    };

    const slimPayload = buildSlimPayload(payload);

    fs.writeFileSync(OUT_SYNC, JSON.stringify(payload, null, 2), "utf8");
    fs.writeFileSync(OUT_SYNC_SLIM, JSON.stringify(slimPayload), "utf8");

    fs.writeFileSync(
        OUT_PORTRAITS,
        `// Auto-generated from official Moonton GMS API\nexport const HERO_PORTRAITS: Record<string, string> = ${JSON.stringify(
            portraitsManifest,
            null,
            2
        )};\n`,
        "utf8"
    );

    console.log("4/4 Sinkronisasi selesai!");
    console.log(`  - Portrait Hero HD: ${portraitOk}/${parsedHeroes.length}`);
    console.log(`  - Ikon Skill Resmi: ${skillIconOk}`);
    console.log(`  - Patch Version:    ${patchVersion}${patchExplicit ? " (explicit)" : " (dipertahankan)"}`);
    if (!patchExplicit) {
        console.log("  - Catatan: gunakan --patch=X.Y.Z atau env MLBB_PATCH_VERSION jika Moonton merilis patch baru.");
    }
    console.log(`  - Output JSON:      src/data/official-sync.json & official-sync-slim.json`);
}

main().catch((err) => {
    console.error("Gagal sinkronisasi:", err);
    process.exit(1);
});
