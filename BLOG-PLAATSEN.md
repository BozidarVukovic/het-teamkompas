# Blog artikel plaatsen op mijnteamkompas.nl

## Hoe werkt het
Artikelen staan als markdown-bestanden in `src/content/blog/`.
GitHub triggert automatisch een Firebase-deploy zodra je pusht naar `main`.
Geen `npm run build` of `firebase deploy` nodig — alleen git push.

## Stap voor stap

### 1. Maak een nieuw bestand aan
Maak een `.md` bestand in `src/content/blog/` met de slug als bestandsnaam.
Voorbeeld: `src/content/blog/mijn-nieuwe-artikel.md`

### 2. Frontmatter invullen (bovenaan het bestand)
```
---
title: Jouw titel hier
seoTitle: De vraag die iemand intypt (45 tot 60 tekens)
date: 2026-07-01
description: Korte samenvatting voor Google (max 160 tekens)
image: /blog/images/jouw-afbeelding.jpg
lead: De eerste alinea die cursief verschijnt boven het artikel.
author: Mijn Teamkompas
---
```

**Over `seoTitle`.** De `title` is de kop op de pagina en mag poëtisch zijn, met de filosoof voorop. De `seoTitle` is wat Google toont en hoort de vraag te zijn die een leidinggevende daadwerkelijk intypt. Houd 45 tot 60 tekens aan, zodat hij niet wordt afgekapt.

Zo staat "W. Edwards Deming, kijk eerst naar het systeem" op de pagina, terwijl in de zoekresultaten "Terugkerende fouten: ligt het aan de mens of aan het proces?" verschijnt.

Reden: artikelen met een natuurlijk doorzoekbare titel halen in Search Console vier tot tien keer meer vertoningen dan artikelen met een filosoofnaam in de kop.

### 3. Afbeelding toevoegen
Zet de afbeelding in: `public/blog/images/`

### 4. Artikel schrijven (onder de frontmatter)
Gebruik standaard markdown:
- `## Kopje` voor tussenkopjes
- `*cursief*` voor cursieve tekst
- `**vet**` voor vette tekst
- `> tekst` voor een blockquote (grijs kader links)
- `- - -` voor een horizontale lijn

### 5. Pushen naar GitHub
```bash
cd ~/Desktop/het-teamkompas
git add src/content/blog/mijn-nieuwe-artikel.md
git add public/blog/images/jouw-afbeelding.jpg
git commit -m "Blog: titel van het artikel"
git push origin main
```

Na 1-2 minuten staat het artikel live op mijnteamkompas.nl/blog.

## CMS-alternatief
Je kunt ook via het CMS schrijven: mijnteamkompas.nl/admin
Log in met je GitHub-account — dan hoef je geen code aan te raken.

## Sitemap bijwerken (voor Google)
Voeg na elk nieuw artikel een regel toe aan `public/sitemap.xml`:
```xml
<url>
  <loc>https://www.mijnteamkompas.nl/blog/mijn-nieuwe-artikel</loc>
  <lastmod>2026-07-01</lastmod>
  <changefreq>monthly</changefreq>
  <priority>0.75</priority>
</url>
```

## Vooraf controleren op dubbelingen

`overzicht-artikelen.csv` bevat alle artikelen met datum, titel, slug en bronvermelding. Zoek daarin op de filosoof, de auteur of het onderzoek voordat je begint. Een bron mag terugkomen met een andere passage en een ander argument, mits de twee artikelen naar elkaar verwijzen en het verschil benoemen.

Bijwerken: `node scripts/maak-overzicht-artikelen.mjs`

## Onderwerpkeuze

Toets een onderwerp met één vraag: zou een leidinggevende dit zo intypen in Google? De artikelen op de site ranken goed, maar op onderwerpen waar weinig naar wordt gezocht. De filosoof hoort in het artikel, niet in de zoekvraag.
