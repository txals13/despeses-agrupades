# Despeses agrupades

Aplicació web instal·lable (PWA) de despeses per grups. És també el banc de
proves del mòdul de Despeses de Field Service Log (`txals13/field-service-log`).

## Regles de treball

- **Tot en català**: interfície, comentaris del codi, missatges de commit i
  respostes a l'usuari.
- **Cada millora nova s'anota a `MILLORES.md`** com a `pendent`. A Field
  Service Log no s'hi toca res fins que l'usuari ho decideix.
- **Un commit per canvi**, amb un missatge que digui què fa i per què.
- No hi ha pas de compilació ni dependències: s'edita `index.html` directament.
- El que es diu de Field Service Log a `MILLORES.md` surt del seu manual; on hi
  diu «comprovar», no s'ha mirat el codi.

## Com és

- `index.html`: tota l'app. Un sol `<script>` dins d'un bloc `{ }`, sense
  mòduls. Seccions marcades amb `/* ---------- nom ---------- */`.
- `sw.js`: service worker, xarxa primer amb 3 s i còpia local si no arriba.
  `lib/` i les fonts es serveixen de la còpia local.
- `lib/pdfjs-3.11.174/`: pdf.js. El segon script (`pdf.worker.min.js`) es
  carrega a la mateixa pàgina perquè no calgui un Worker.
- `manifest.webmanifest`, `icon-*.png`: instal·lació.
- `manual.html` i `manual/`: manual per a l'usuari, enllaçat des de Grups. Les
  captures són del grup inventat «Fira de Lleida» a 375 px; si canvia una
  pantalla, s'han de tornar a fer i repassar el text.

## Dades (tot a l'aparell)

- IndexedDB `despeses-agrupades`: magatzem `kv` (claus `docs/<id>` i
  `grups/<id>`) i `blobs` (fotos i PDF). L'objecte `local` hi dona la forma
  `db.doc(camí).set/update/delete` i `db.collection(nom).onSnapshot`.
- IndexedDB `despeses-cua`: documents que esperen lectura o revisió.
- `localStorage`: `dg_cur` (grup triat), `dg_gem` (clau de Gemini), `dg_ord` (ordre de la llista de despeses), `dg_tpl` (plantilles d'Excel, `[{id,nom,info}]`; el fitxer és a `blobs`), `dg_nom` (nom per a la plantilla), `dg_cards`
  (targetes conegudes, `[{n:'1234',t:'empresa'|'personal'}]`; `dg_card` és
  l'antiga targeta única d'empresa i encara es llegeix si no hi ha llista).
- Un grup: `id, nom, creat, tancat, cats[]` (`cats` són les seves categories;
  buit vol dir les de `CATS`, i `gCats()` és qui ho resol).
- Una despesa: `id, grup, proveidor, nif_proveidor, tipus, numero, albara, factura,
  data, hora, categoria, concepte, moneda, pagat, targeta, en_efectiu, retornar, linies[], iva[],
  base, quota, total, notes, imgs[], pdfs[], creat, actualitzat`. `norm()` és
  l'únic lloc on es defineix la forma.
- El total i l'IVA impresos manen; les línies són el detall i poden no
  quadrar-hi (`calc()` ho avisa, no ho corregeix).

## Negoci

- Albarans: `factOf(albarà)` diu de quina factura és (camp `factura` amb l'id,
  `'-'` per «de cap», o buit i llavors es mira si una factura del mateix
  establiment porta el seu número a `albara`). `counts(d)` és fals per als
  albarans ja facturats: `totals()` i `monthDocs()` no els sumen, i per tant
  tampoc el Resum, les fitxes ni les exportacions. `linesOf()` dona a una
  factura sense línies les dels seus albarans.
- `dedu(d)` diu si l'IVA es podria deduir (factura o subministrament amb número,
  data i NIF vàlid) i què hi falta. És una pista, no cap regla fiscal completa.
- `estCard()` i `byYear()`: fitxa d'establiment any per any i avís del model 347
  (`L347`, 3.005,06 € amb IVA, només en euros).
- Secció `paquet per a la gestoria`: zip amb el llibre de factures rebudes (CSV)
  i la carpeta `documents/`. Sense albarans ni comprovants de targeta.

## Lectura

- `gemini()` crida `generateContent` amb la clau a la URL (amb capçaleres
  pròpies el navegador falla al preflight). Prova els models de `MODELS` per ordre
  (`gemini-3.5-flash` primer) i passa al següent si la clau no el té (404, o 429
  amb «limit: 0» al nivell gratuït). Sense saldo o amb el límit diari esgotat,
  `gemStop` atura les lectures.
- Una lectura rep totes les fotos del lot, numerades, i torna
  `{"documents":[{pagines:[…], …}]}`. `splitItem()` parteix el lot en una
  entrada per document i `autoMerge()` uneix les entrades que són el mateix
  document (`sameDoc()`: mateix número i establiment, o rebut i comprovant de
  targeta del mateix dia i import).
- «Separa» (`separate()`) desfà una agrupació: el que havia unit `autoMerge()`
  torna a ser el que era (ho guarda a `parts`), i el que havia agrupat la lectura
  es parteix en una entrada per pàgina i es torna a llegir. El que se separa
  queda marcat `solo` i no es torna a unir sol.
- «Uneix» uneix a mà dues entrades llegides del mateix grup (`joinQ()`, la
  mateixa unió que fa `autoMerge()`): manen les dades de la primera que es tria,
  i el total, de la segona. «Separa» ho desfà.
- Sense clau o sense cobertura el document espera a la cua; «A mà» l'obre per
  escriure'l.

## Plantilles d'Excel

- Secció `plantilles d'Excel` d'`index.html`. Un `.xlsx` és un zip d'XML:
  `unzip()`/`zip()` el llegeixen i l'escriuen amb `DecompressionStream`, sense
  llibreries, i `setCell()` canvia cel·les dins del text XML del full. La resta
  del fitxer no es toca.
- `tplScan()` troba la fila de capçaleres (una cel·la «FECHA» amb tipus de
  despesa al costat o a sota, segons `TPLCOL`), les files buides de sota i les
  caselles de nom, motiu, data i divisa. Només entén plantilles d'una fila per
  dia; feta i provada amb una sola plantilla, que no és al repositori.
- Un fitxer per moneda, i un de nou quan s'acaben les files.
- `recalc()` calcula les fórmules i en desa el resultat, perquè molts visors
  ensenyen el valor desat sense recalcular. Només entén aritmètica i `SUM`; el
  que no entén ho deixa com estava.

## Provar

```bash
python -m http.server 8080
```

i obrir `http://localhost:8080`. Obrir `index.html` com a fitxer no serveix
(el service worker i IndexedDB volen http). Les proves fetes fins ara han estat
amb un navegador automatitzat i respostes simulades de Gemini: **la lectura
amb una clau real i la instal·lació en un telèfon no s'han provat**.

## Pendent

- La lectura amb una clau real i l'ús en un telèfon no s'han comprovat des d'aquí.
- La secció «Si el grup és un negoci» del manual no té captures, i les de Grups
  i del Resum són d'abans dels botons «Categories» i «Per a la gestoria».
- Hi ha una altra versió de l'app com a artifact dins de Claude («Despeses
  agrupades»), amb les dades al núvol de Claude. Va per darrere d'aquesta: no
  té l'agrupació automàtica.
