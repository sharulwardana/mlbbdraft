import fs from "node:fs";
import path from "node:path";

const DIR_ITEMS = path.resolve("public/images/items");
const DIR_EMBLEMS = path.resolve("public/images/emblems");
const DIR_SPELLS = path.resolve("public/images/spells");
const DIR_MAP = path.resolve("public/images/map");

for (const dir of [DIR_ITEMS, DIR_EMBLEMS, DIR_SPELLS, DIR_MAP]) {
  fs.mkdirSync(dir, { recursive: true });
}

// Pemetaan slug item/blessing -> nama File di Fandom Wiki
const ITEM_FILE_MAP = {
  // Attack
  "blade-of-despair": "File:Blade of Despair.png",
  "berserkers-fury": "File:Berserker's Fury.png",
  "endless-battle": "File:Endless Battle.png",
  "demon-hunter-sword": "File:Demon Hunter Sword.png",
  "great-dragon-spear": "File:Great Dragon Spear.png",
  "malefic-gun": "File:Malefic Gun.png",
  "war-axe": "File:War Axe.png",
  "malefic-roar": "File:Malefic Roar.png",
  "sea-halberd": "File:Sea Halberd.png",
  "corrosion-scythe": "File:Corrosion Scythe.png",
  "rose-gold-meteor": "File:Rose Gold Meteor.png",
  "haas-claws": "File:Haas' Claws.png",
  "hunter-strike": "File:Hunter Strike.png",
  "golden-staff": "File:Golden Staff.png",
  "blade-of-the-heptaseas": "File:Blade of the Heptaseas.png",
  "wind-of-nature": "File:Wind of Nature.png",
  "windtalker": "File:Windtalker.png",
  "sky-piercer": "File:Sky Piercer.png",

  // Magic
  "holy-crystal": "File:Holy Crystal.png",
  "wishing-lantern": "File:Wishing Lantern.png",
  "lightning-truncheon": "File:Lightning Truncheon.png",
  "glowing-wand": "File:Glowing Wand.png",
  "starlium-scythe": "File:Starlium Scythe.png",
  "blood-wings": "File:Blood Wings.png",
  "enchanted-talisman": "File:Enchanted Talisman.png",
  "fleeting-time": "File:Fleeting Time.png",
  "ice-queen-wand": "File:Ice Queen Wand.png",
  "clock-of-destiny": "File:Clock of Destiny.png",
  "feather-of-heaven": "File:Feather of Heaven.png",
  "concentrated-energy": "File:Concentrated Energy.png",
  "genius-wand": "File:Genius Wand.png",
  "divine-glaive": "File:Divine Glaive.png",
  "winter-crown": "File:Winter Crown.png",
  "flask-of-the-oasis": "File:Flask of the Oasis.png",

  // Defense
  "guardian-helmet": "File:Guardian Helmet.png",
  "queens-wings": "File:Queen's Wings.png",
  "antique-cuirass": "File:Antique Cuirass.png",
  "valkyries-shield": "File:Valkyrie's Shield.png",
  "immortality": "File:Immortality.png",
  "chastise-pauldron": "File:Chastise Pauldron.png",
  "bruteforce-breastplate": "File:Brute Force Breastplate.png",
  "dominance-ice": "File:Dominance Ice.png",
  "blade-armor": "File:Blade Armor.png",
  "cursed-helmet": "File:Cursed Helmet.png",
  "radiant-armor": "File:Radiant Armor.png",
  "oracle": "File:Oracle.png",
  "thunder-belt": "File:Thunder Belt.png",

  // Movement
  "warrior-boots": "File:Warrior Boots.png",
  "tough-boots": "File:Tough Boots.png",
  "magic-shoes": "File:Magic Shoes.png",
  "arcane-boots": "File:Arcane Boots.png",
  "swift-boots": "File:Swift Boots.png",
  "rapid-boots": "File:Rapid Boots.png",
  "demon-shoes": "File:Demon Shoes.png",

  // Blessings
  "conceal": "File:Active - Conceal.png",
  "encourage": "File:Passive - Encourage.png",
  "favor": "File:Passive - Favor.png",
  "dire-hit": "File:Passive - Dire Hit.png",
  "flame-retribution": "File:Flame Retribution.png",
  "ice-retribution": "File:Ice Retribution.png",
  "bloody-retribution": "File:Bloody Retribution.png",
};

const EMBLEM_FILE_MAP = {
  // Sets
  "assassin": "File:Custom Assassin Emblem.png",
  "marksman": "File:Custom Marksman Emblem.png",
  "mage": "File:Custom Mage Emblem.png",
  "fighter": "File:Custom Fighter Emblem.png",
  "tank": "File:Custom Tank Emblem.png",
  "support": "File:Custom Support Emblem.png",
  "common": "File:Basic Common Emblem.png",

  // Tier 1 Talents
  "thrill": "File:Thrill.png",
  "swift": "File:Swift.png",
  "vitality": "File:Vitality.png",
  "rupture": "File:Rupture.png",
  "inspire": "File:Inspire (Talent).png",
  "firmness": "File:Firmness.png",
  "agility": "File:Agility.png",
  "fatal": "File:Fatal.png",

  // Tier 2 Talents
  "wilderness-blessing": "File:Wilderness Blessing.png",
  "seasoned-hunter": "File:Seasoned Hunter.png",
  "tenacity": "File:Tenacity.png",
  "master-assassin": "File:Master Assassin.png",
  "bargain-hunter": "File:Bargain Hunter.png",
  "festival-of-blood": "File:Festival of Blood.png",
  "pull-yourself-together": "File:Pull Yourself Together.png",
  "weapon-master": "File:Weapon Master (Talent).png",

  // Tier 3 Talents
  "concussive-blast": "File:Concussive Blast.png",
  "war-cry": "File:War Cry.png",
  "temporal-reign": "File:Temporal Reign.png",
  "impure-rage": "File:Impure Rage.png",
  "quantum-charge": "File:Quantum Charge.png",
  "killing-spree": "File:Killing Spree.png",
  "lethal-ignition": "File:Lethal Ignition.png",
  "brave-smite": "File:Brave Smite.png",
  "focusing-mark": "File:Focusing Mark.png",
  "weakness-finder": "File:Weakness Finder.png",
};

const SPELL_FILE_MAP = {
  "purify": "File:Purify.png",
  "flicker": "File:Flicker.png",
  "sprint": "File:Sprint.png",
  "vengeance": "File:Vengeance.png",
  "retribution": "File:Retribution.png",
  "aegis": "File:Aegis.png",
  "inspire": "File:Inspire.png",
  "petrify": "File:Petrify.png",
  "execute": "File:Execute.png",
  "flameshot": "File:Flameshot.png",
  "revitalize": "File:Revitalize.png",
  "arrival": "File:Arrival.png",
};

async function resolveFandomUrls(fileTitles) {
  const result = {};
  const chunkSize = 40;

  for (let i = 0; i < fileTitles.length; i += chunkSize) {
    const chunk = fileTitles.slice(i, i + chunkSize);
    const url = `https://mobile-legends.fandom.com/api.php?action=query&titles=${encodeURIComponent(
      chunk.join("|")
    )}&prop=imageinfo&iiprop=url&redirects=1&format=json`;

    const res = await fetch(url, {
      headers: { "User-Agent": "DawnMetaBot/1.0 (Local Asset Sync)" },
    });
    if (!res.ok) continue;
    const json = await res.json();

    const normalized = new Map(
      (json.query?.normalized ?? []).map((n) => [n.from, n.to])
    );
    const redirects = new Map(
      (json.query?.redirects ?? []).map((r) => [r.from, r.to])
    );
    const pagesByTitle = new Map(
      Object.values(json.query?.pages ?? {}).map((p) => [p.title, p])
    );

    for (const orig of chunk) {
      let t = normalized.get(orig) ?? orig;
      t = redirects.get(t) ?? t;
      const page = pagesByTitle.get(t);
      const imgUrl = page?.imageinfo?.[0]?.url;
      if (imgUrl) {
        result[orig] = imgUrl;
      }
    }
  }
  return result;
}

async function downloadAll(mapObj, targetDir, label) {
  const fileTitles = Object.values(mapObj);
  const urlByTitle = await resolveFandomUrls(fileTitles);
  let ok = 0;
  const missing = [];

  for (const [slug, fileTitle] of Object.entries(mapObj)) {
    const url = urlByTitle[fileTitle];
    if (!url) {
      missing.push(`${slug} (${fileTitle})`);
      continue;
    }
    const outPath = path.join(targetDir, `${slug}.png`);
    if (!fs.existsSync(outPath)) {
      const res = await fetch(url, {
        headers: { "User-Agent": "DawnMetaBot/1.0" },
      });
      if (!res.ok) {
        missing.push(`${slug} (HTTP ${res.status})`);
        continue;
      }
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(outPath, buf);
    }
    ok++;
  }
  console.log(`[${label}] ${ok}/${Object.keys(mapObj).length} tersimpan.`);
  if (missing.length) {
    console.warn(`  Missing ${label}:`, missing);
  }
}

async function main() {
  await downloadAll(ITEM_FILE_MAP, DIR_ITEMS, "ITEMS");
  await downloadAll(EMBLEM_FILE_MAP, DIR_EMBLEMS, "EMBLEMS & TALENTS");
  await downloadAll(SPELL_FILE_MAP, DIR_SPELLS, "BATTLE SPELLS");

  // Map resmi Sanctum Island HD (2400x1080)
  const mapUrlMap = await resolveFandomUrls(["File:Sanctum Island Map.jpg"]);
  const mapUrl = mapUrlMap["File:Sanctum Island Map.jpg"];
  const mapOut = path.join(DIR_MAP, "land-of-dawn.jpg");
  if (mapUrl) {
    const res = await fetch(mapUrl, { headers: { "User-Agent": "DawnMetaBot/1.0" } });
    if (res.ok) {
      fs.writeFileSync(mapOut, Buffer.from(await res.arrayBuffer()));
      console.log("[MAP] land-of-dawn.jpg tersimpan.");
    }
  }

  // Bersihkan file kandidat map sementara jika ada
  for (const tmp of ["sanctum.jpg", "jungle2026.jpg", "minimapRework.jpg", "imperial.png"]) {
    const p = path.join(DIR_MAP, tmp);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
