#!/usr/bin/env bash
# =============================================================================
# Self-host the mockup images (design/CREDITS.md — the licence record).
# Downloads every Wikimedia / Unsplash asset referenced by the mockups into
# public/images/ so next/image serves optimised local copies — no hotlinks,
# no third-party requests at runtime.
#
# Re-run any time; files already present are skipped.
# =============================================================================
set -euo pipefail

cd "$(dirname "$0")/.."
mkdir -p public/images

# Wikimedia (browsers' thumbnail endpoints) — semantic names, licence record in
# design/CREDITS.md section 1.
fetch() { # fetch <url> <output>
  local url="$1" out="public/images/$2"
  if [ -s "$out" ]; then
    echo "  exists: $2"
  else
    echo "  fetch : $2"
    curl -fsSL --retry 3 -A "RothschildBrotherhood-site-build/1.0 (contact via website)" "$url" -o "$out"
  fi
}

fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Kloster_Wiblingen_Bibliothekssaal_01.jpg/1920px-Kloster_Wiblingen_Bibliothekssaal_01.jpg" "wiblingen-library-hall.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Mayer_Amschel_Rothschild.jpg/250px-Mayer_Amschel_Rothschild.jpg" "mayer-amschel-rothschild.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Great_coat_of_arms_of_Rothschild_family.svg/500px-Great_coat_of_arms_of_Rothschild_family.svg.png" "rothschild-coat-of-arms.png"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Frankfurt_Taunusbahnhof_1850.jpg/500px-Frankfurt_Taunusbahnhof_1850.jpg" "frankfurt-taunusbahnhof-1850.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Waddesdon_Manor_north_west_2016.jpg/500px-Waddesdon_Manor_north_west_2016.jpg" "waddesdon-manor.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Haus_der_Rothschilds_in_der_Frankfurter_Judengasse.jpg/500px-Haus_der_Rothschilds_in_der_Frankfurter_Judengasse.jpg" "judengasse-house.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Moritz_Daniel_Oppenheim_%281800-1882%29_-_The_Elector_of_Hesse_Entrusting_Mayer_Amschel_Rothschild_%281743%E2%80%931812%29%2C_with_His_Treasure_-_1535170_-_National_Trust.jpg/500px-Moritz_Daniel_Oppenheim_%281800-1882%29_-_The_Elector_of_Hesse_Entrusting_Mayer_Amschel_Rothschild_%281743%E2%80%931812%29%2C_with_His_Treasure_-_1535170_-_National_Trust.jpg" "elector-hesse-treasure.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Nathan_Mayer_de_Rothschild%2C_sculptor_unknown%2C_early_1800s_-_Waddesdon_Manor_-_Buckinghamshire%2C_England_-_DSC07735.jpg/250px-Nathan_Mayer_de_Rothschild%2C_sculptor_unknown%2C_early_1800s_-_Waddesdon_Manor_-_Buckinghamshire%2C_England_-_DSC07735.jpg" "nathan-mayer-rothschild-250.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Nathan_Mayer_de_Rothschild%2C_sculptor_unknown%2C_early_1800s_-_Waddesdon_Manor_-_Buckinghamshire%2C_England_-_DSC07735.jpg/500px-Nathan_Mayer_de_Rothschild%2C_sculptor_unknown%2C_early_1800s_-_Waddesdon_Manor_-_Buckinghamshire%2C_England_-_DSC07735.jpg" "nathan-mayer-rothschild-500.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Ch%C3%A2teau_Lafite-Rothschild.jpg/500px-Ch%C3%A2teau_Lafite-Rothschild.jpg" "chateau-lafite.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Lionel_de_Rothschild_HOC.jpg/330px-Lionel_de_Rothschild_HOC.jpg" "lionel-rothschild.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/WalterRothschildWithZebras.jpg/500px-WalterRothschildWithZebras.jpg" "walter-rothschild-zebras.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/New_Court_Rothschild_Building.jpg/330px-New_Court_Rothschild_Building.jpg" "new-court.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/KnessetBuildingNov152022.jpg/250px-KnessetBuildingNov152022.jpg" "knesset.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Red_Drawing_Room_at_Waddesdon_Manor.jpg/250px-Red_Drawing_Room_at_Waddesdon_Manor.jpg" "waddesdon-red-drawing-room.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/James_de_Rothschild_%281792-1868%29.jpg/250px-James_de_Rothschild_%281792-1868%29.jpg" "james-de-rothschild.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Edmond_James_de_Rothschild.jpg/250px-Edmond_James_de_Rothschild.jpg" "edmond-james-de-rothschild.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Walter_Rothschild%2C_2nd_Baron_Rothschild.jpg/250px-Walter_Rothschild%2C_2nd_Baron_Rothschild.jpg" "walter-2nd-baron-rothschild.jpg"
fetch "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Jacob_Rothschild_Amana_nli_%28cropped%29.jpg/250px-Jacob_Rothschild_Amana_nli_%28cropped%29.jpg" "jacob-rothschild.jpg"

# Unsplash (unsplash.com/license) — named by photo id, licence record in
# design/CREDITS.md section 2.
for id in \
  1460925895917-afdab827c52f \
  1522071820081-009f0129c71c \
  1554224155-6726b3ff858f \
  1579621970563-ebec7560ff3e \
  1454165804606-c3d57bc86b40 \
  1517048676732-d65bc937f952 \
  1495474472287-4d71bcdd2085 \
  1450101499163-c8848c66ca85 \
  1529156069898-49953e39b3ac \
  1434030216411-0b793f4b4173 \
  1461749280684-dccba630e2f6 \
  1516534775068-ba3e7458af70 \
; do
  fetch "https://images.unsplash.com/photo-${id}?q=80&w=1200&auto=format&fit=crop" "unsplash-${id}.jpg"
done

echo "Done. Files in public/images/:"
ls -la public/images | tail -n +2
