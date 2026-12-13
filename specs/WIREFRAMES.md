# Wireframes

Desktop is 1440 on a 1200 container, 12 columns, 24px gutter. Mobile is 390,
single column, 16px gutter. Column spans are written on each band.

## sec-01-hero  ·  86dvh, photo, type bottom left

```
1440                                                   390
+--------------------------------------------------+  +------------------+
| [header 72px, static, one line]                  |  | [logo]     MENU  |
+--------------------------------------------------+  +------------------+
|                                                  |  |                  |
|   photograph, full bleed, object-position 42/38  |  |  photograph      |
|   detail in the upper two thirds                 |  |                  |
|                                                  |  |                  |
|                                                  |  |  Nutriamo        |
|   Nutriamo talenti,        <- cols 1-8, serif    |  |  talenti,        |
|   sfamiamo il futuro          76px, 2 lines      |  |  sfamiamo        |
|                                                  |  |  il futuro       |
|   [ Chi siamo -> ]         <- white fill CTA     |  |  [ Chi siamo ]   |
+--------------------------------------------------+  +------------------+
       scrim rises from the bottom edge, measured per image
```

## sec-02-purpose  ·  sky-300, type only, no CTA

```
+--------------------------------------------------+
|                                                  |
|   Il futuro a            <- cols 1-6, serif 56px |
|   misura di Natura          measure 14ch         |
|                                                  |
+--------------------------------------------------+
```

## sec-03-pillars  ·  paper, staircase indent, five cells for five values

```
Cinque parole che useremo spesso.        <- cols 1-5
  01  Vivibilità                         <- step 0
      Superfici che tornano permeabili.
        02  Resilienza                   <- step 1, +6vw
            Colture che reggono...
          03  Food Security              <- step 2, +12vw
              ...
            04  Natura                   <- step 3
              05  Tecnologia             <- step 4
  Chi siamo ->
```
Mobile: indent collapses to zero, numerals to a 2rem column.

## sec-04-method  ·  photo bleeds off the left edge, rail on the right

```
+---------------------+----------------------------+
| photo, 38vw         |  COME COLTIVIAMO --------   |
| full height         |  Sensori sotto le radici    |
|                     |  ------------------------   |
|                     |  01  Germinazione           |
|                     |  ------------------------   |
|                     |  02  Trapianto              |
|                     |  ------------------------   |
|                     |  03  Ciclo chiuso           |
|                     |  ------------------------   |
|                     |  04  Raccolta               |
|                     |  ------------------------   |
|                     |  Progetti ->   Il metodo -> |
+---------------------+----------------------------+
```
Mobile: photo becomes a 3:2 band above the rail. Numerals drop to h1 size.
One hairline above each step, plus one under the last. Never both on every row.

## sec-05-proof  ·  asymmetric, basis in the same block

```
+-------------------+------------------------------+
| Ciclo             | L'acqua che le piante non    |
| chiuso            | assorbono viene raccolta...  |
| cols 1-5, 56px    |                              |
|                   | | Le basi di calcolo di ogni |
|                   | | dato stanno sulla pagina   |
| Il metodo ->      | | del metodo.                |
+-------------------+------------------------------+
```

## sec-06-projects  ·  photo index, alternate columns dropped

```
Quello che abbiamo costruito.
+---------+           +---------+           +---------+
| 4:5     |  +------+ | 4:5     |  +------+ | 4:5     |
| photo   |  | drop | | photo   |  | drop | | photo   |
+---------+  +------+ +---------+  +------+ +---------+
2024  Nome            2023  Nome            2023  Nome
one line summary      one line summary      one line summary
```
Cell count always equals item count. Mobile: single column, no drop.

## sec-07-storia  ·  compressed horizontal axis

```
In ordine di data.        Fondazione, prototipi, competizioni.
================================================== strong rule
 2021        2022        2023        2024        2025
 milestone   milestone   milestone   milestone   milestone
                                              La storia ->
```
Mobile: the axis becomes stacked rows, each with its own hairline above.

## sec-08-greenspace  ·  inverted, hard edge top and bottom

```
+--------------------------------------------------+  <- 1px hard edge
|  [pointy lockup]                                 |
|  SMART GREENSPACE ---                            |
|  Coltivare dove non       | L'unità che porta il |
|  arriva la pioggia        | ciclo chiuso fuori.. |
|  cols 1-7                 | Spazio ->   cols 8-12|
+--------------------------------------------------+  <- 1px hard edge
    data-brand="greenspace". The pointy mark appears here and on
    /spazio and nowhere else.
```

## sec-09-where  ·  text left, photo right

```
+-------------------+------------------------------+
| Dove ci trovi     |                              |
| cols 1-5          |   photo 3:2, cols 6-12       |
| edificio, aula,   |                              |
| orario.           |                              |
| Contatti ->       |                              |
+-------------------+------------------------------+
```

## sec-10-involved  ·  two tracks, vertical hairline between

```
Due modi per stare dentro.
==================================================  strong rule
 Unisciti al team          |  Sostienici
 Apriamo le candidature... |  Materiali, componenti...
 [ Unisciti a noi -> ]     |  [ Unisciti a noi -> ]
                       vertical hairline
```
Mobile: hairline moves from the left edge of track 2 to above it.

## sec-footer  ·  editorial hairline footer, full nav repeat

```
+--------------------------------------------------+
| [logo]           NAVIGA      CONTATTI   INFORMA.. |
| Agritech &       Chi siamo   Contatti   Il metodo |
| vertical farming Progetti    Unisciti             |
| Team studentesco La storia                        |
| del Polito.      Spazio                           |
|                  Unisciti                         |
| ------------------------------------------------ |
| (c) 2026   disclosure on generated imagery   IT/EN|
+--------------------------------------------------+
```
The full nav repeat is the documented mitigation for a static, non sticky
header on long pages.

## Inner pages

All seven share `PageHero`: 62dvh photograph, statement bottom left, no
eyebrow and no CTA, followed by a paper lead band at 58ch. `/spazio` wraps the
whole page in `BrandScope` and opens with the Greenspace lockup above the hero.
