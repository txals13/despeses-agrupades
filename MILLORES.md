# Millores per valorar a Field Service Log

Aquesta app fa de banc de proves del mòdul de Despeses de Field Service Log.
Aquí s'anota cada cosa que surt aquí i que potser val la pena portar-hi. No
s'implementa res a Field Service Log fins que es decideix.

**Decisió**: `pendent`, `sí`, `no` o `fet` (amb la data).

La columna «A Field Service Log» diu el que se'n sap pel manual
(`manual.html`, capítol 12); on diu «comprovar», no s'ha mirat el codi.

| # | Millora | Aquí | A Field Service Log | Decisió |
|---|---------|------|---------------------|---------|
| 1 | Detall de línies de producte en factures i albarans, amb categoria per línia | Fet | No hi és: només «concepte» | pendent |
| 2 | Evolució de preus per producte i establiment | Fet (al Resum) | No hi és | pendent |
| 3 | Avís quan base + IVA no sumen el total, o les línies no sumen el total | Fet | Comprovar | pendent |
| 4 | Avís de document repetit pel mateix establiment i número, encara que sigui en un altre grup | Fet | Té «Treu la repetida» per fotos del mateix paper; comprovar si mira el número | pendent |
| 5 | Forma de pagament «Transferència o rebut bancari» | Fet | Només targeta d'empresa, personal i efectiu | pendent |
| 6 | Si un document no es pot pujar en desar, no es desa a mitges: «Torna a provar» o «Desa sense el document» | Fet | Comprovar (allà la pujada a Drive va en una cua a part) | pendent |
| 7 | Reintents limitats de lectura (3) i botó «A mà» per escriure la despesa amb el document adjunt | Fet | El tiquet espera i es llegeix sol; comprovar si hi ha límit | pendent |
| 8 | PDF llargs: es llegeixen les 7 primeres pàgines i les 3 últimes | Fet | Gemini llegeix el PDF sencer | no cal |
| 9 | Còpia de seguretat en un sol `.json` amb fotos i PDF, i importació sense duplicar | Fet | Les dades van a Drive i al ZIP del projecte | pendent |
| 10 | Resum per establiment | Fet | El resum és per categoria i forma de pagament | pendent |
| 11 | Exportació a CSV (despeses i línies) | Fet | Té Excel, més complet | no cal |
| 12 | Agrupació automàtica: es trien de cop moltes fotos i una sola lectura diu quines pàgines són del mateix document (mateix número de factura o rebut, pàgines que es continuen) | Fet | Cada foto és una despesa; diverses pàgines s'afegeixen a mà dins la despesa | pendent |
| 13 | Unir sols el rebut i el comprovant de targeta del mateix dia i import, i les pàgines d'una factura llegides per separat | Fet, sense confirmació | Ho proposa amb «Uneix-los» i s'ha d'acceptar | pendent |
| 14 | Comprovació de la lectura: torna a llegir les fotos i els PDF d'una còpia i compara el resultat amb les dades que la còpia portava (què quadra dins de cada document i quins camps canvien), i, si es vol, desa de la lectura nova les línies, els imports que sumen el total i els camps buits, sense trepitjar l'establiment, el NIF, el número ni la data que ja hi havia | Retirat el 2026-12-19: va servir per passar les dades antigues a la lectura nova i ja no cal | No hi és | no cal |
| 15 | Dos grups amb el mateix nom són un de sol: en importar una còpia, les despeses van al grup que ja té aquell nom, i els grups repetits que ja hi hagi s'uneixen sols | Fet | Comprovar (allà les despeses van per projecte) | pendent |
| 16 | Documents únics: un fitxer idèntic a un de guardat, en espera o ja triat no es torna a afegir (empremta SHA-256, abans de gastar cap lectura); un document llegit amb el mateix número i establiment, o el mateix establiment, dia i import, surt com a «Repetit» a la llista d'espera i a la revisió, i per desar-lo cal confirmar-ho | Fet | Té «Treu la repetida» per fotos del mateix paper; comprovar què mira | pendent |
| 17 | Esborrar un grup amb totes les seves despeses, fotos i PDF (amb confirmació que diu quantes se n'esborren), i «Esborra-ho tot» per buidar l'aparell | Fet | Comprovar | pendent |
| 18 | Als resums, el mateix establiment escrit de maneres diferents compta com un de sol (sense majúscules, accents, signes ni «S.L.», o pel mateix NIF); es mostra el nom més escrit i les despeses no es toquen | Fet (Resum i preus de productes) | Comprovar | pendent |
| 19 | Comprovar el caràcter de control del NIF (DNI, NIE i NIF d'entitat) i avisar a la revisió quan no és vàlid: a la prova real, 10 de 34 NIF van sortir mal llegits | Fet | Comprovar | pendent |
| 20 | Quan Google diu que la clau de Gemini no té saldo, les lectures s'aturen a la primera amb un missatge clar, i els documents queden en espera sense gastar reintents; el mateix amb el límit diari d'una clau gratuïta, i si la clau no té un model es prova el següent | Fet (el límit diari i els models de recanvi, només amb errors simulats) | Comprovar | pendent |
| 21 | Diverses targetes, cadascuna d'empresa o personal (abans només una d'empresa): la lectura tria sola la mena de targeta per les 4 xifres, i el resum per forma de pagament dona una fila per targeta | Fet | Comprovar | pendent |
| 22 | Despesa pagada a mitges: un camp «D'això, en efectiu» (`en_efectiu`) diu quina part del total es va pagar en efectiu; el resum la suma a «Efectiu» i la resta a la targeta, i surt a l'exportació CSV. La lectura l'omple quan el document ho diu | Fet (la lectura, sense provar amb una clau real) | Comprovar | pendent |
| 23 | Quan una lectura falla i es tornarà a provar, l'app diu el motiu (Gemini ple o amb error, massa lectures seguides, resposta tallada, més de 3 minuts, sense connexió) en lloc de dir sempre «no hi ha prou cobertura»; el motiu també surt a la fila del document en espera | Fet (amb errors simulats) | Comprovar | pendent |
| 24 | La lectura treu el detall de línies també dels tiquets (botiga, supermercat, bar, restaurant), no només de factures i albarans: la petició deia de deixar-lo buit «per a un tiquet senzill». La lectura diu si els imports de les línies porten l'IVA a dins (`linies_amb_iva`) i, si és així, l'app el treu en entrar, perquè les línies es desen sempre sense IVA | Fet (amb respostes simulades; falta veure-ho amb una clau real) | Comprovar | pendent |
| 25 | Filtres al resum: a més del mes, per establiment, categoria i forma de pagament (tot el resum i les exportacions CSV els segueixen), i una taula de totals per producte (quantitat i import sense IVA, de més a menys) amb cerca i filtre per categoria de producte | Fet | Comprovar | pendent |
| 26 | Període del resum: a més de tot el grup o un mes, es pot triar un any, un trimestre o un interval entre dues dates; es combina amb els altres filtres i les exportacions CSV el segueixen | Fet | Comprovar | pendent |
| 27 | Les taules del resum s'ordenen tocant la capçalera de la columna (textos de la A a la Z, números de més a menys; un segon toc ho gira); les files de secció i de total no es mouen | Fet | Comprovar | pendent |
| 28 | Fitxa de moviments: tocar un producte, una categoria de producte, una categoria, un establiment o una forma de pagament al resum n'obre la fitxa dins del període i els filtres posats. D'un producte: total, quantitat, preu mitjà, últim, mínim i màxim, i les línies on surt; d'una categoria de producte, els seus productes i línies; de la resta, les despeses. Tocar un moviment obre la despesa | Fet | Comprovar | pendent |
| 29 | Botó «Torna» a la despesa guardada: porta d'on es venia (llista, resum o fitxa) i, si hi ha canvis sense desar, ho demana dues vegades | Fet | Comprovar | pendent |
| 30 | Visor de fotos: tocar una miniatura de la despesa l'obre a pantalla completa, amb zoom (dos dits, roda, doble toc o botons), arrossegar quan hi ha zoom i pas d'una foto a l'altra | Fet (els gestos, només amb esdeveniments simulats; falta un telèfon de veritat) | Comprovar | pendent |
| 31 | La llista de despeses es pot ordenar: per data (noves o antigues primer), import, establiment, categoria, número de document o últimes entrades; l'ordre triat es recorda a l'aparell | Fet | Comprovar | pendent |
| 32 | Les fotos es guarden dretes: la lectura diu quants graus cal girar cada pàgina perquè el text es llegeixi dret (`girs`) i l'app la gira abans de desar-la; al visor hi ha un botó per girar a mà una foto 90 graus, també d'una despesa ja guardada | Fet (el gir automàtic, amb una resposta simulada; falta veure si Gemini l'encerta) | Comprovar | pendent |
| 33 | A la fitxa d'un producte, «Mes a mes»: quantitat, import i preu mitjà de cada mes, amb els mesos més barats i més cars marcats, i un gràfic del preu mitjà al llarg dels mesos per veure quan surt més barat | Fet | Comprovar | pendent |
| 34 | La casella de la clau de Gemini ja no és de tipus contrasenya (es continua veient amb punts): el navegador la prenia per un inici de sessió i oferia desar la contrasenya cada vegada que s'omplia una altra casella | Fet (falta confirmar-ho a Chrome amb el gestor de contrasenyes actiu) | Comprovar | pendent |
| 35 | Casella «A retornar» a cada despesa (`retornar`): mentre no es toca segueix la forma de pagament (targeta personal o efectiu, i en un pagament a mitges només la part en efectiu); marcada o desmarcada a mà, mana. El resum dona l'import a retornar i el no retornable, es pot filtrar per això, surt a la llista i a l'exportació CSV | Fet | Comprovar | pendent |
| 36 | Passar la clau de Gemini a un altre equip amb un enllaç: «Passa la clau a un altre equip» el comparteix o el copia, i en obrir-lo la clau queda desada allà i desapareix de l'adreça. No és automàtic: s'ha d'obrir un cop a cada equip | Fet (compartir des d'un telèfon, sense provar) | Comprovar | pendent |
| 37 | Manual per a l'usuari (`manual.html`) amb captures de cada pantalla fetes amb dades inventades, enllaçat des del peu de la pantalla Grups | Fet | Comprovar (Field Service Log ja té manual) | pendent |
| 38 | Unir a mà dues entrades llegides de la llista d'espera: «Uneix» a la primera i «Uneix amb aquesta» a l'altra. Fa servir la mateixa unió que l'automàtica (`joinQ`), i «Separa» la desfà | Fet | Comprovar | pendent |
| 39 | Exportar a plantilles d'Excel: a Grups es puja un `.xlsx` buit amb una fila per dia i una columna per tipus de despesa, i al Resum «Exporta a Excel» l'omple amb les despeses del període i els filtres. Els àpats es reparteixen per l'hora del tiquet. No es torna a generar el full: només es canvien les cel·les, i el format, el logotip i les fórmules queden com eren. Sense llibreries | Fet per a la «Hoja de gastos» de l'usuari; altres plantilles, sense provar. Obrir-lo amb l'Excel de debò, sense comprovar | Comprovar | pendent |
| 40 | L'exportació a Excel deixa els totals calculats dins del fitxer (`recalc()`: sumes, restes, productes, divisions i SUM, també en fórmules compartides). Abans confiava que l'Excel els recalculés en obrir, i a la vista protegida i als visors del telèfon sortien a zero | Fet | Comprovar | pendent |

## Què té Field Service Log que aquí no hi és

Per si es decideix al revés, portar-ho cap aquí:

- Unir el rebut amb el comprovant de la targeta, i els avisos «FALTA COMPROVANT» / «FALTA REBUT».
- Girar i retallar la foto del tiquet.
- Fotos de documentació que no es llegeixen.
- Excel de despeses i el full de despeses de l'empresa.
- Numeració de les despeses i noms de fitxer amb el número de projecte.
- Sincronització entre aparells amb Google Drive.
- Tres idiomes.

## Notes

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
