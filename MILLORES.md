# Millores per valorar a Field Service Log

Aquesta app fa de banc de proves del mòdul de Despeses de Field Service Log.
Aquí s'anota cada cosa que surt aquí i que potser val la pena portar-hi. No
s'implementa res a Field Service Log fins que es decideix.

**Decisió**: `pendent`, `sí`, `no` o `fet` (amb la data).

La columna «A Field Service Log» surt del codi d'allà (`index.html`, mòdul de
Despeses, funcions `ex…` i `xe…`), llegit el 2026-12-20 sense tocar-hi res.
Si allà canvia, aquesta columna queda antiga.

| # | Millora | Aquí | A Field Service Log | Decisió |
|---|---------|------|---------------------|---------|
| 1 | Detall de línies de producte en factures i albarans, amb categoria per línia | Fet | No hi és: `EX_FIELDS` no té línies i la lectura només demana un `concept` curt | pendent |
| 2 | Evolució de preus per producte i establiment | Fet (al Resum) | No hi és (sense línies no hi ha preus per producte) | pendent |
| 3 | Avís quan base + IVA no sumen el total, o les línies no sumen el total | Fet | No hi és: l'únic avís és «TARGETA DIFERENT»; hi ha un sol tipus d'IVA per despesa | pendent |
| 4 | Avís de document repetit pel mateix establiment i número, encara que sigui en un altre grup | Fet | No hi és: `exSuggest` no mira el número ni el NIF i només compara dins d'una visita | pendent |
| 5 | Forma de pagament «Transferència o rebut bancari» | Fet | No hi és: `EX_PAY` té empresa, personal i efectiu | pendent |
| 6 | Si un document no es pot pujar en desar, no es desa a mitges: «Torna a provar» o «Desa sense el document» | Fet | No aplica: la pujada va per una cua i la despesa es desa igualment | pendent |
| 7 | Reintents limitats de lectura (3) i botó «A mà» per escriure la despesa amb el document adjunt | Fet | A mitges: no hi ha reintents sols; un error queda aturat fins que es prem «Torna-ho a provar». Escriure a mà sempre es pot | pendent |
| 8 | PDF llargs: es llegeixen les 7 primeres pàgines i les 3 últimes | Fet | No aplica: el PDF va sencer fins a 15 MB | no cal |
| 9 | Còpia de seguretat en un sol `.json` amb fotos i PDF, i importació sense duplicar | Fet | No aplica: les despeses viatgen amb la visita a Drive i al ZIP del projecte | pendent |
| 10 | Resum per establiment | Fet | No hi és: `exSummary` suma per categoria i per forma de pagament | pendent |
| 11 | Exportació a CSV (despeses i línies) | Fet | No aplica: té Excel | no cal |
| 12 | Agrupació automàtica: es trien de cop moltes fotos i una sola lectura diu quines pàgines són del mateix document (mateix número de factura o rebut, pàgines que es continuen) | Fet | No hi és: una despesa per fitxer, i la petició diu que totes les imatges són d'una sola despesa | pendent |
| 13 | Unir sols el rebut i el comprovant de targeta del mateix dia i import, i les pàgines d'una factura llegides per separat | Fet, sense confirmació | A mitges: proposa només rebut + comprovant (mateix dia i moneda, menys de 20 min) i cal acceptar-ho; les pàgines d'una factura no les uneix | pendent |
| 14 | Comprovació de la lectura: torna a llegir les fotos i els PDF d'una còpia i compara el resultat amb les dades que la còpia portava (què quadra dins de cada document i quins camps canvien), i, si es vol, desa de la lectura nova les línies, els imports que sumen el total i els camps buits, sense trepitjar l'establiment, el NIF, el número ni la data que ja hi havia | Retirat el 2026-12-19: va servir per passar les dades antigues a la lectura nova i ja no cal | No hi és; té «Torna a llegir», que respecta els camps tocats a mà | no cal |
| 15 | Dos grups amb el mateix nom són un de sol: en importar una còpia, les despeses van al grup que ja té aquell nom, i els grups repetits que ja hi hagi s'uneixen sols | Fet | No aplica: no hi ha grups, les despeses són de la visita | pendent |
| 16 | Documents únics: un fitxer idèntic a un de guardat, en espera o ja triat no es torna a afegir (empremta SHA-256, abans de gastar cap lectura); un document llegit amb el mateix número i establiment, o el mateix establiment, dia i import, surt com a «Repetit» a la llista d'espera i a la revisió, i per desar-lo cal confirmar-ho | Fet | A mitges: sense empremta de fitxer; després de llegir marca «dup» per dia, total, hora i establiment i ofereix «Treu la repetida». No mira el número ni atura el desat | pendent |
| 17 | Esborrar un grup amb totes les seves despeses, fotos i PDF (amb confirmació que diu quantes se n'esborren), i «Esborra-ho tot» per buidar l'aparell | Fet | A mitges: s'esborra una despesa amb confirmació; no hi ha esborrat en bloc de despeses | pendent |
| 18 | Als resums, el mateix establiment escrit de maneres diferents compta com un de sol (sense majúscules, accents, signes ni «S.L.», o pel mateix NIF); es mostra el nom més escrit i les despeses no es toquen | Fet (Resum i preus de productes) | No hi és (tampoc hi ha resum per establiment) | pendent |
| 19 | Comprovar el caràcter de control del NIF (DNI, NIE i NIF d'entitat) i avisar a la revisió quan no és vàlid: a la prova real, 10 de 34 NIF van sortir mal llegits | Fet | No hi és: el NIF només es talla a 30 caràcters. Compte: allà el camp també és per a NIF estrangers | pendent |
| 20 | Quan Google diu que la clau de Gemini no té saldo, les lectures s'aturen a la primera amb un missatge clar, i els documents queden en espera sense gastar reintents; el mateix amb el límit diari d'una clau gratuïta, i si la clau no té un model es prova el següent | Fet (el límit diari i els models de recanvi, només amb errors simulats) | A mitges: si la clau no té el model passa al de recanvi, però no tracta el 429, el saldo ni el límit diari; cada tiquet falla pel seu compte | pendent |
| 21 | Diverses targetes, cadascuna d'empresa o personal (abans només una d'empresa): la lectura tria sola la mena de targeta per les 4 xifres, i el resum per forma de pagament dona una fila per targeta | Fet | No hi és: una sola targeta d'empresa (`LS_EXLAST4`); el resum no separa per targeta | pendent |
| 22 | Despesa pagada a mitges: un camp «D'això, en efectiu» (`en_efectiu`) diu quina part del total es va pagar en efectiu; el resum la suma a «Efectiu» i la resta a la targeta, i surt a l'exportació CSV. La lectura l'omple quan el document ho diu | Fet (la lectura, sense provar amb una clau real) | No hi és | pendent |
| 23 | Quan una lectura falla i es tornarà a provar, l'app diu el motiu (Gemini ple o amb error, massa lectures seguides, resposta tallada, més de 3 minuts, sense connexió) en lloc de dir sempre «no hi ha prou cobertura»; el motiu també surt a la fila del document en espera | Fet (amb errors simulats) | A mitges: desa i ensenya a la fitxa el missatge cru de Google, sense classificar, i a la llista no surt. No té límit de temps | pendent |
| 24 | La lectura treu el detall de línies també dels tiquets (botiga, supermercat, bar, restaurant), no només de factures i albarans: la petició deia de deixar-lo buit «per a un tiquet senzill». La lectura diu si els imports de les línies porten l'IVA a dins (`linies_amb_iva`) i, si és així, l'app el treu en entrar, perquè les línies es desen sempre sense IVA | Fet (amb respostes simulades; falta veure-ho amb una clau real) | No hi és (com l'1) | pendent |
| 25 | Filtres al resum: a més del mes, per establiment, categoria i forma de pagament (tot el resum i les exportacions CSV els segueixen), i una taula de totals per producte (quantitat i import sense IVA, de més a menys) amb cerca i filtre per categoria de producte | Fet | No hi és: el resum no té filtres | pendent |
| 26 | Període del resum: a més de tot el grup o un mes, es pot triar un any, un trimestre o un interval entre dues dates; es combina amb els altres filtres i les exportacions CSV el segueixen | Fet | No aplica: el període és la visita | pendent |
| 27 | Les taules del resum s'ordenen tocant la capçalera de la columna (textos de la A a la Z, números de més a menys; un segon toc ho gira); les files de secció i de total no es mouen | Fet | No hi és: la taula del resum és fixa | pendent |
| 28 | Fitxa de moviments: tocar un producte, una categoria de producte, una categoria, un establiment o una forma de pagament al resum n'obre la fitxa dins del període i els filtres posats. D'un producte: total, quantitat, preu mitjà, últim, mínim i màxim, i les línies on surt; d'una categoria de producte, els seus productes i línies; de la resta, les despeses. Tocar un moviment obre la despesa | Fet | No hi és: les files del resum no es poden tocar | pendent |
| 29 | Botó «Torna» a la despesa guardada: porta d'on es venia (llista, resum o fitxa) i, si hi ha canvis sense desar, ho demana dues vegades | Fet | A mitges: «Cancel·la» torna a la llista i només avisa si s'ha girat o retallat la imatge; els camps canviats es perden sense avís | pendent |
| 30 | Visor de fotos: tocar una miniatura de la despesa l'obre a pantalla completa, amb zoom (dos dits, roda, doble toc o botons), arrossegar quan hi ha zoom i pas d'una foto a l'altra | Fet (els gestos, només amb esdeveniments simulats; falta un telèfon de veritat) | A mitges: un toc fa la foto gran i les miniatures canvien de foto; sense zoom amb dos dits ni arrossegar | pendent |
| 31 | La llista de despeses es pot ordenar: per data (noves o antigues primer), import, establiment, categoria, número de document o últimes entrades; l'ordre triat es recorda a l'aparell | Fet | No hi és: sempre per data, hora i ordre d'entrada | pendent |
| 32 | Les fotos es guarden dretes: la lectura diu quants graus cal girar cada pàgina perquè el text es llegeixi dret (`girs`) i l'app la gira abans de desar-la; al visor hi ha un botó per girar a mà una foto 90 graus, també d'una despesa ja guardada | Fet (el gir automàtic, amb una resposta simulada; falta veure si Gemini l'encerta) | A mitges: gir a mà de 90° i retall, també d'una despesa guardada; la lectura no diu cap gir | pendent |
| 33 | A la fitxa d'un producte, «Mes a mes»: quantitat, import i preu mitjà de cada mes, amb els mesos més barats i més cars marcats, i un gràfic del preu mitjà al llarg dels mesos per veure quan surt més barat | Fet | No hi és (com el 2) | pendent |
| 34 | La casella de la clau de Gemini ja no és de tipus contrasenya (es continua veient amb punts): el navegador la prenia per un inici de sessió i oferia desar la contrasenya cada vegada que s'omplia una altra casella | Fet (falta confirmar-ho a Chrome amb el gestor de contrasenyes actiu) | No hi és, i és a propòsit: `gemIn` és `type="password"` dins d'un `<form>` propi amb `autocomplete="new-password"`. Veure si allà Chrome també ho pregunta | pendent |
| 35 | Casella «A retornar» a cada despesa (`retornar`): mentre no es toca segueix la forma de pagament (targeta personal o efectiu, i en un pagament a mitges només la part en efectiu); marcada o desmarcada a mà, mana. El resum dona l'import a retornar i el no retornable, es pot filtrar per això, surt a la llista i a l'exportació CSV | Fet | A mitges: «(a retornar)» és una etiqueta fixa per a targeta personal i efectiu; no hi ha casella per despesa, ni import, ni filtre | pendent |
| 36 | Passar la clau de Gemini a un altre equip amb un enllaç: «Passa la clau a un altre equip» el comparteix o el copia, i en obrir-lo la clau queda desada allà i desapareix de l'adreça. No és automàtic: s'ha d'obrir un cop a cada equip | Fet (compartir des d'un telèfon, sense provar) | Resolt d'una altra manera: la clau arriba als altres aparells per la configuració de l'empresa a Drive | pendent |
| 37 | Manual per a l'usuari (`manual.html`) amb captures de cada pantalla fetes amb dades inventades, enllaçat des del peu de la pantalla Grups | Fet | Ja hi és (manual en tres idiomes) | pendent |
| 38 | Unir a mà dues entrades llegides de la llista d'espera: «Uneix» a la primera i «Uneix amb aquesta» a l'altra. Fa servir la mateixa unió que l'automàtica (`joinQ`), i «Separa» la desfà | Fet | No hi és: només es pot acceptar la parella proposada o afegir un paper dins d'una despesa; no hi ha «Separa» després d'unir | pendent |
| 39 | Exportar a plantilles d'Excel: a Grups es puja un `.xlsx` buit amb una fila per dia i una columna per tipus de despesa, i al Resum «Exporta a Excel» l'omple amb les despeses del període i els filtres. Els àpats es reparteixen per l'hora del tiquet. No es torna a generar el full: només es canvien les cel·les, i el format, el logotip i les fórmules queden com eren. Sense llibreries | Fet per a la «Hoja de gastos» de l'usuari; altres plantilles, sense provar. Obrir-lo amb l'Excel de debò, sense comprovar | Ja hi és, però per a un sol full: `exBuildTpl` omple aquesta mateixa «Hoja de gastos» amb les cel·les fixes a `EX_TPL` (amb JSZip) i rebutja qualsevol altre full. Aquí la plantilla es reconeix per les capçaleres | pendent |
| 40 | L'exportació a Excel deixa els totals calculats dins del fitxer (`recalc()`: sumes, restes, productes, divisions i SUM, també en fórmules compartides). Abans confiava que l'Excel els recalculés en obrir, i a la vista protegida i als visors del telèfon sortien a zero | Fet | A mitges: escriu a mà el total de cada fila i de quatre cel·les fixes i posa `fullCalcOnLoad`; no calcula cap altra fórmula | pendent |
| 41 | Avís d'IVA no deduïble (`dedu()`): si una despesa porta IVA però no és una factura amb número, data i NIF vàlid de qui la fa, l'editor ho diu amb el motiu, el Resum separa «IVA de factures completes» i «IVA que no es podria deduir» (amb la llista de què falta a cadascuna) i el CSV té la columna «IVA deduïble». És una pista per demanar factures, no un consell fiscal | Fet. Les regles són les generals; no sap res de factures simplificades amb el NIF del client ni de règims especials | Sense mirar al codi d'allà. Allà són despeses de viatge i probablement no aplica | pendent |
| 42 | Categories pròpies de cada grup (`grup.cats`, `gCats()`): a Grups, «Categories» obre la llista del grup, una per línia, amb dos botons per posar-hi les d'un negoci (gènere, lloguer, subministraments…) o les de viatge. Són les que rep Gemini com a opcions en llegir un document d'aquell grup i les que es proposen a l'editor. Viatgen amb la còpia `.json` | Fet. Que Gemini triï bé entre categories pròpies, sense provar amb una clau real | Sense mirar al codi d'allà | pendent |
| 43 | Fitxa de proveïdor: en tocar un establiment al Resum, a més de les seves despeses surt el NIF, les altres maneres com s'ha escrit el nom i una taula «Any per any» amb tot el grup (`estCard()`, `byYear()`). Si un any passa de 3.005,06 € amb IVA, la fila diu «model 347», i el Resum té una targeta amb tots els establiments que hi passen | Fet. Compta per establiment unificat i només en euros; no sap què queda fora del 347 (retencions, etc.) | Sense mirar al codi d'allà. Probablement no aplica a despeses de viatge | pendent |
| 44 | Albarans lligats a la seva factura: un albarà que ja és dins d'una factura no suma al Resum, a les fitxes ni a les exportacions (`factOf()`, `counts()`). Es lliga sol quan la factura del mateix establiment porta el número de l'albarà a «Albarans que inclou» (camp `albara`, que ara també es demana a Gemini), o a mà: a l'editor de la factura es marquen els seus albarans i diu si sumen el mateix; a l'editor de l'albarà es tria la factura. Una factura sense línies agafa el detall de productes dels seus albarans (`linesOf()`). Mentre la factura no arriba, l'albarà compta | Fet. Que Gemini ompli bé els números d'albarà d'una factura, sense provar amb una clau real | Sense mirar al codi d'allà. Probablement no aplica a despeses de viatge | pendent |
| 45 | Paquet per a la gestoria: al Resum, un botó baixa un `.zip` amb el llibre de factures rebudes del període i els filtres (CSV: una fila per document i tipus d'IVA, amb número d'ordre, NIF, base, quota, total, si l'IVA es podria deduir i què hi falta) i la carpeta `documents/` amb les fotos i els PDF, numerats igual que al llibre. No hi entren albarans ni comprovants de targeta. Fa servir el mateix `zip()` de les plantilles d'Excel, sense llibreries | Fet. Les columnes són les habituals d'un llibre de factures rebudes; no s'ha contrastat amb cap gestoria | Sense mirar al codi d'allà. Probablement no aplica a despeses de viatge | pendent |

## Què té Field Service Log que aquí no hi és

Per si es decideix al revés, portar-ho cap aquí:

- Unir el rebut amb el comprovant de la targeta, i els avisos «FALTA COMPROVANT» / «FALTA REBUT».
- Girar i retallar la foto del tiquet.
- Fotos de documentació que no es llegeixen.
- Excel de despeses i el full de despeses de l'empresa.
- Numeració de les despeses i noms de fitxer amb el número de projecte.
- Sincronització entre aparells amb Google Drive.
- Tres idiomes.
- Camps dubtosos: la lectura diu de quins camps no està segura (`doubt`) i surten en taronja fins que es toquen.
- En tornar a llegir, els camps tocats a mà no es trepitgen; estat «PER REVISAR».
- Avís «TARGETA DIFERENT»: marcada com a targeta d'empresa però amb altres xifres al tiquet.
- Tria a mà d'esmorzar, dinar o sopar per despesa, a més de l'hora.
- La lectura diu quina mena de paper és cada imatge (rebut, comprovant, factura) i demana raó social, adreça i país.
- Diverses monedes al resum, una columna per moneda.
- La data de la foto com a data provisional de la despesa.

## Notes

- 2026-12-20. Comparació amb el codi de Field Service Log (abans la columna
  sortia del manual). De les 40: 3 ja hi són (el manual, la plantilla d'Excel, però
  només per a un full, i passar la clau, d'una altra manera), 11 a mitges, 20
  no hi són i 6 no hi apliquen. Allà la
  lectura és una crida per despesa i torna un sol objecte sense línies; aquí
  torna diversos documents amb línies, girs i part en efectiu. Les dues apps
  omplen la mateixa «Hoja de gastos» amb els mateixos talls d'hora per als
  àpats.
- 2026-12-19. Les mateixes 37 factures, llegides per Claude a partir de les
  fotos de la còpia i comprovades amb un script (unitats × preu = total de
  cada línia, les línies de cada tipus d'IVA sumen la base de la taula del peu,
  base + IVA = total): 36 quadren del tot i a l'altra li falta una pàgina a les
  fotos. Coses que val la pena saber per a la lectura de l'app: el NIF del
  majorista només surt en lletra petita i vertical al marge, i el «NIF/CIF»
  gran és el del client (d'aquí els NIF mal llegits); les fotos d'una factura
  solen venir desordenades (pàgina 2, 3, 1); una línia pot quedar partida entre
  dos fulls; i «Aplicació de Promocions» i l'impost de begudes ensucrades del
  peu són informatius, ja inclosos a les línies. Aquesta comprovació per
  tipus d'IVA contra la taula del peu és més fina que la que fa l'app.
- 2026-12-19. Primera prova amb una clau de Gemini real: «Comprova la lectura»
  sobre 37 factures llargues d'un mateix majorista (d'1 a 62 línies), còpia de
  Compres del bar. De les 34 que han tornat dades, les línies sumen el total
  en 33 (a la còpia, en 6) i base + IVA dona el total en 33 (a la còpia, en 12,
  amb 2 d'equivocades que ara surten bé). El detall de línies (millora 1) ja
  es pot portar amb més confiança. El que ha anat pitjor: 3 lectures han
  tornat buides sense avisar; el NIF ha sortit mal llegit en 10 de 34 (a la
  còpia eren tots bons); en una factura rectificativa el número és el de la
  factura que rectifica; i a una li falta una pàgina a les fotos. Per tant la
  lectura nova no es pot desar a cegues damunt de les dades d'abans.
- 2026-12-19. Comprovació de la lectura (14): provada només amb respostes
  simulades de Gemini. Llegeix cada document de la còpia per separat, de manera
  que comprova l'extracció de dades, no l'agrupació de fotos barrejades.

- 2026-12-19. Agrupació automàtica (12 i 13): provada només amb respostes
  simulades de Gemini. Falta veure amb tiquets reals si agrupa bé. Una
  agrupació equivocada es desfà amb «Separa»; no es poden unir dues entrades a
  mà.
- 2026-12-19. Primera versió. En importar la còpia de Compres del bar, les
  línies de 31 de les 35 factures no sumaven el total imprès. Abans de portar
  el detall de línies (millora 1) a Field Service Log, cal veure si la lectura
  amb Gemini les treu bé en factures llargues.
