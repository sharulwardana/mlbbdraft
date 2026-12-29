import assert from "node:assert/strict";

const baseUrl = process.env.BASE_URL || "http://localhost:3021";

async function run() {
    const htmlRoutes = [
        "/",
        "/tier-list",
        "/heroes",
        "/heroes/harith",
        "/heroes/alpha",
        "/heroes/diggie",
        "/battlefield",
        "/draft",
    ];
    for (const route of htmlRoutes) {
        const res = await fetch(`${baseUrl}${route}`);
        const text = await res.text();
        assert.equal(res.status, 200, `${route} expected 200, got ${res.status}`);
        assert.ok(!text.includes("__next_error__"), `${route} rendered __next_error__`);
        const plain = text.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ");
        if (route === "/heroes/harith") {
            assert.ok(plain.includes("SAMPEL MENTAH"), "/heroes/harith missing honest synergy note");
            assert.ok(plain.includes("Resep Komponen"), "/heroes/harith missing ItemRecipeTree section");
        }
        if (route === "/heroes/alpha") {
            assert.ok(plain.includes("melebihi batas 40%"), "/heroes/alpha missing 40% CDR overflow warning");
            assert.ok(plain.includes("+40% (+10% over)"), "/heroes/alpha missing +40% (+10% over) CDR pill");
        }
        if (route === "/heroes/diggie") {
            assert.ok(plain.includes("melebihi batas 45%"), "/heroes/diggie missing 45% CDR overflow warning");
            assert.ok(plain.includes("+45% (+5% over)"), "/heroes/diggie missing +45% (+5% over) CDR pill");
        }
        console.log(`PASS  GET ${route} (200)`);
    }

    const ogRoutes = [
        "/opengraph-image",
        "/draft/opengraph-image",
        "/heroes/harith/opengraph-image",
    ];
    for (const route of ogRoutes) {
        const res = await fetch(`${baseUrl}${route}`);
        const ctype = res.headers.get("content-type") || "";
        const buf = await res.arrayBuffer();
        assert.equal(res.status, 200, `${route} expected 200, got ${res.status}`);
        assert.match(ctype, /image\/png/i, `${route} expected image/png, got ${ctype}`);
        assert.ok(buf.byteLength > 5000, `${route} PNG unexpectedly small (${buf.byteLength} bytes)`);
        console.log(`PASS  GET ${route} (PNG ${buf.byteLength} bytes)`);
    }

    const healthRes = await fetch(`${baseUrl}/api/health`);
    const health = await healthRes.json();
    assert.equal(healthRes.status, 200);
    assert.ok(health.liveMeta, "/api/health missing liveMeta observability object");
    assert.equal(typeof health.liveMeta.schemaWarningsCount, "number");
    console.log(`PASS  GET /api/health (status=${health.status}, source=${health.liveMeta.source})`);

    const liveRes = await fetch(`${baseUrl}/api/meta/live`);
    const live = await liveRes.json();
    assert.equal(liveRes.status, 200);
    assert.ok(Array.isArray(live.schemaWarnings), "/api/meta/live missing schemaWarnings array");
    console.log(`PASS  GET /api/meta/live (source=${live.source}, defaultRank=${live.defaultRank})`);

    // Refresh rate limit check (limit 3/min/IP)
    const refreshStatuses = [];
    for (let i = 0; i < 4; i++) {
        const r = await fetch(`${baseUrl}/api/meta/live?refresh=1`);
        refreshStatuses.push(r.status);
        if (i === 0) {
            assert.equal(r.headers.get("cache-control"), "no-store");
        }
    }
    assert.equal(refreshStatuses[3], 429, `Expected 4th refresh=1 to hit 429, got ${refreshStatuses.join(",")}`);
    console.log(`PASS  GET /api/meta/live?refresh=1 rate-limit (${refreshStatuses.join(",")})`);

    const heroesRes = await fetch(`${baseUrl}/api/heroes?limit=5`);
    const heroesJson = await heroesRes.json();
    assert.equal(heroesRes.status, 200);
    assert.equal(heroesJson.meta.returned, 5);
    assert.ok(heroesJson.meta.dataSource);
    console.log(`PASS  GET /api/heroes?limit=5 (source=${heroesJson.meta.dataSource})`);

    const harithRes = await fetch(`${baseUrl}/api/heroes/harith`);
    const harithJson = await harithRes.json();
    assert.equal(harithRes.status, 200);
    assert.equal(harithJson.data.slug, "harith");
    console.log(`PASS  GET /api/heroes/harith (tier=${harithJson.data.tier})`);

    const notFoundRes = await fetch(`${baseUrl}/api/heroes/not-a-hero`);
    assert.equal(notFoundRes.status, 404);
    console.log("PASS  GET /api/heroes/not-a-hero (404)");

    const draftRes = await fetch(`${baseUrl}/api/draft/recommend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            userRole: "jungle",
            enemySlugs: ["tigreal", "fredrinn", "barats"],
            allySlugs: ["tigreal"],
            limit: 4,
        }),
    });
    const draftJson = await draftRes.json();
    assert.equal(draftRes.status, 200);
    assert.ok(draftJson.matchupAnalysis, "missing matchupAnalysis");
    assert.ok(Array.isArray(draftJson.suppressSlugs), "missing suppressSlugs");
    assert.ok(draftJson.suppressSlugs.includes("barats"), "barats should be in suppressSlugs");
    const topRec = draftJson.recommendations[0];
    assert.ok(topRec.recommendedEmblem?.baseTalents, "missing baseTalents");
    assert.ok(topRec.recommendedBuild?.itemSlugs?.length >= 5, "missing itemSlugs");
    if (topRec.heroSlug === "aulus") {
        assert.ok(
            topRec.recommendedBuild.itemSlugs.includes("sea-halberd"),
            `Expected Aulus DPS carry anti-heal sea-halberd, got ${topRec.recommendedBuild.itemSlugs.join(",")}`
        );
    }
    console.log(`PASS  POST /api/draft/recommend (top1=${topRec.heroSlug}, spell=${topRec.recommendedSpell}, items=${topRec.recommendedBuild.itemSlugs.join(",")})`);

    console.log("\nALL E2E SMOKE CHECKS PASSED.");
}

run().catch((err) => {
    console.error("E2E smoke failed:", err);
    process.exit(1);
});
