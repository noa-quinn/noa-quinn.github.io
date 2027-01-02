# Bildquellen der Website noaquinn.com

Alle Fotos unter der **Unsplash-Lizenz** (https://unsplash.com/de/lizenz): kostenlos, kommerzielle Nutzung erlaubt, keine Namensnennung nötig, Bearbeitung erlaubt; nicht erlaubt ist nur der Weiterverkauf unveränderter Bilder oder der Aufbau eines Konkurrenzdienstes. Abgerufen am 02.12.2026 in 2000 px Breite (`?w=2000&q=82&fm=jpg&fit=max`), danach mit Pillow verkleinert, als JPEG und WebP gespeichert, Metadaten entfernt. Freigabe des Downloads durch Fabian am 02.12.2026.

| Datei (Basis) | Motiv auf der Seite | Fotograf | Unsplash-ID | Seite | Original |
|---|---|---|---|---|---|
| `licht-*.jpg/.webp` | Bildband unter dem Leitsatz | J Shim | `UHhlWF-hVE4` | https://unsplash.com/de/fotos/UHhlWF-hVE4 | https://images.unsplash.com/photo-1588840908083-3b854a29ee5f (2000×1333), Ausschnitt 21:9 ab y=175 |
| `papier-*.jpg/.webp` | Abschnitt „Der Verlag“ | Jan Kahánek | `g3O5ZtRk2E4` | https://unsplash.com/de/fotos/g3O5ZtRk2E4 | https://images.unsplash.com/photo-1483546416237-76fd26bbcdd1 (2000×1333) |
| `lesen-*.jpg/.webp` | Abschnitt „Programm“ | Oleg Zarevennyi | `TislfTYCUVQ` | https://unsplash.com/de/fotos/TislfTYCUVQ | https://images.unsplash.com/photo-1789930445611-3b13fd7d6de4 (2000×946) |

Ersetzt am 02.12.2026 auf Fabians Wunsch: zuvor `P7o_eXXnXTM` (Efe Kekikciler, Sonnenlicht an Wand mit Stoff) – Motiv war im Bandausschnitt nicht erkennbar; nicht mehr verwendet.

Keine der Aufnahmen zeigt ein Gesicht; keine wird als Bild von Noa Quinn ausgegeben (Grundsatz 5).

Logos: `../logo/` aus `marke/logo/` (eigene Marke). Schriften: `../schriften/` (SIL OFL, Lizenztexte daneben).

## Von bauen.py erzeugte Bilder (eigene Arbeit, keine Fotos, keine KI-Bilder)
| Datei | Motiv auf der Seite | Quelle |
|---|---|---|
| `/bilder/signet-papier.svg` | Abschnitt „Die Autorin“ (Startseite) | `04_bau/muster.py` → `signet_papier()`: Verlagszeichen N·Q, Schrift Source Serif 4 als Pfade (SIL OFL) |
| `/vorlagen/hochzeitsplaner/kachel-*.jpg/.webp` (Hochformat wie Buchcover) und `titel-*.jpg/.webp` (4:3) | Kachel „Hochzeitsplaner-Kit“ auf Startseite und `/vorlagen/`, großes Bild der Produktseite | `bauen.py` → `planer_bild()`, zusammengesetzt aus `daten/projekte/V2/04_bau/grafik/illustration/unser_tag_deckblatt.png` und `kachel_motiv.png` (V2, eigene Vektorarbeit Grafik, Planer-Reihe, Palette Hochzeit) auf Rosé #F4E4E1 wie das Checklisten-Deckblatt; ohne Text, Band oder Siegel (Auflage Art Direction 08.12.2026). Erzeugt 08.12.2026 |
| `/vorlagen/hochzeitsplaner/bild-1…5-*.jpg/.webp` | Galerie der Produktseite | Etsy-Listingbilder `daten/projekte/V2/06_release/etsy/bilder/01–05` (eigene Arbeit, echte Beispieldatei) |
| `/vorlagen/haushaltsbuch/kachel-*.jpg/.webp` (Hochformat) und `titel-*.jpg/.webp` (4:3) | Kachel „Haushaltsbuch“ auf Startseite und `/vorlagen/`, großes Bild der Produktseite | `bauen.py` → `planer_bild()`, zusammengesetzt aus `daten/projekte/V1/04_bau/grafik/illustration_zuhause.png` und `kacheln.png` (V1, eigene Vektorarbeit Grafik, Planer-Reihe) auf Reihengrün #3D6B45 wie das Excel-Deckblatt; ohne Text. Erzeugt 18.12.2026 |
| `/vorlagen/haushaltsbuch/bild-1…6-*.jpg/.webp` | Galerie der Produktseite | Etsy-Listingbilder DE `daten/projekte/V1/04_bau/listing/de/etsy_02, 03, 09, 05, 06, 08` (eigene Arbeit, echte Beispieldatei) |

## Spiele (NQ Games, ergänzt 12.12.2026)
| Datei | Motiv auf der Seite | Quelle |
|---|---|---|
| `google-play-de.png` | Badge „Jetzt bei Google Play“ auf `/nq-games/` und `/metrum/`, verlinkt direkt auf den Store-Eintrag | Offizielles Badge von Google, unverändert: https://play.google.com/intl/de/badges/static/images/badges/de_badge_web_generic.png (abgerufen 12.12.2026). Nutzung nach den Badge-Richtlinien von Google (https://partnermarketinghub.withgoogle.com/brands/google-play/visual-identity/badge-guidelines/); Markenhinweis „Google Play und das Google Play-Logo sind Marken von Google LLC.“ steht auf beiden Seiten |
| `app-store-de.svg` | Badge „Laden im App Store“ auf `/nq-games/` und `/metrum/`, verlinkt direkt auf https://apps.apple.com/app/id6844934649 | Offizielles deutsches Badge von Apple (schwarz, de-de), unverändert: https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/de-de (abgerufen 20.12.2026). Nutzung nach den App-Store-Marketing-Richtlinien von Apple (https://developer.apple.com/app-store/marketing/guidelines/): nicht kleiner als andere Store-Badges (CSS: sichtbar gleich hoch wie das Google-Badge), Markenhinweis „Apple, das Apple-Logo und App Store sind Marken der Apple Inc., die in den USA und weiteren Ländern eingetragen sind.“ steht auf beiden Seiten |
| `metrum-icon-256.png`, `metrum-icon-512.png` | App-Symbol auf `/metrum/` | Eigenes App-Symbol von Metrum (S1, `06_release/screenshots/googleplay/icon_512.png`) |
| `wortfuge-icon-256.png`, `wortfuge-icon-512.png` | Symbol auf `/wortfuge/` (ab Release S3) | Eigenes Symbol von Wortfuge (S3, `03_gestaltung/store/icon_1024_2812.png`, verkleinert, 256 Farben); KI-Bild mit Protokoll `S3/03_gestaltung/protokoll/bildprotokoll_2812.md`, Recht R1 frei (S3 `05_pruefung/recht.md` Abschnitt 6, 30.12.2026) |

## Gratis-Bereich (19.12.2026)
- `/gratis/<slug>/vorschau-{400,800}.{jpg,webp}`: Bild der ersten PDF-Seite, gerendert von `gratis.py` (PyMuPDF) aus dem eigenen PDF in `04_bau/gratis/`; Inhalt eigene Gestaltung (Rätsel aus `gemeinsam/raetsel/` mit festen Seeds, Texte Verlag, Schriften Manrope und Atkinson Hyperlegible, SIL OFL, `marke/schriften/`). Keine Fremdbilder, keine KI-Bilder.
