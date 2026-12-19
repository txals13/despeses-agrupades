# Despeses agrupades

Aplicació web instal·lable per portar despeses agrupades per viatge, projecte,
visita o negoci. Es fotografien els tiquets, o s'hi afegeixen imatges i PDF de
rebuts i factures, se'n revisen les dades i cada grup té el seu resum per
categoria, forma de pagament i moneda.

## Com funciona

- **Tot es guarda a l'aparell** (IndexedDB del navegador). No hi ha cap servidor
  ni cap compte. Per això cal exportar una còpia de tant en tant: *Grups ›
  Còpia de seguretat*.
- **Lectura dels tiquets amb Gemini.** Cada persona hi posa la seva clau
  (*Grups › Clau de Gemini*); les imatges s'envien a Google només per
  llegir-les. Sense clau, les despeses s'entren a mà.
- **Sense cobertura** l'app obre igual; els documents queden en espera i es
  llegeixen sols quan torna.
- **PDF**: cada PDF és un document; es converteix en imatges a l'aparell
  (pdf.js, a `lib/`) i es guarda també l'original.
- **Importació**: les còpies `.json` d'aquesta app i les de Compres del bar.

## Fitxers

- `index.html`: tota l'app (HTML, CSS i JavaScript, sense pas de compilació).
- `sw.js`: service worker (xarxa primer, còpia local si no arriba).
- `manifest.webmanifest` i `icon-*.png`: perquè es pugui instal·lar.
- `lib/pdfjs-3.11.174/`: pdf.js, de `pdfjs-dist@3.11.174` (Apache-2.0).

## Publicar

És un lloc estàtic: es serveix tal com és amb GitHub Pages des de la branca
`main`, carpeta arrel. Per provar-lo en local:

```bash
python3 -m http.server 8080
```
