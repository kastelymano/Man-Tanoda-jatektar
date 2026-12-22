# Man-Tanoda-jatektar
Manó Tanoda Játékos tanulás 2. Osztály 

## Új játék mérése

1. A főoldali kártya legyen egy article elem, benne h3 címmel és a játékra mutató hivatkozással, például `<article class="game"><h3>Számmanó</h3><a href="szammano.html">Indítás</a></article>`. A fájlnév a tartós azonosító. Használj legfeljebb 64 kis angol betűt, számot, kötőjelet vagy aláhúzást. A cím később módosítható. A fájl a főoldallal azonos mappába kerüljön.
2. A játék kódja előtt töltsd be egyszer a `<script src="meres.js"></script>` fájlt. A megnyitást magától számolja.
3. Ha a játék a tanoda.js stars.earn rendszerét használja, a befejezés is automatikus. Egyedi játéknál az utolsó feladat teljesítésekor hívd meg egyszer a `window.tanodaBefejezes?.();` függvényt. Mentés visszatöltésekor vagy a jutalom újbóli megjelenítésekor ne hívd meg.

A statisztika a közzétett főoldalról frissül. A helyi teszt nem küld adatot. A befejezést próbáld ki újrajátszással és visszalépéssel is.
