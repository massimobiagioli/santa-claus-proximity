<div class="cover">
<h1>Santa Claus Proximity</h1>
<p class="subtitle">Libretto di istruzioni</p>
<p class="subtitle">Monta il circuito passo passo</p>
<div class="badge">Tempo: 30-45 minuti</div>
<p class="note">Per bambini di 10 anni. Per la parte elettrica chiama un adulto.</p>
</div>

# 1. Il kit necessario

Metti tutto sul tavolo. Controlla di avere ogni pezzo.

| N. | Pezzo | Quanti | A cosa serve |
| --- | --- | --- | --- |
| 1 | Raspberry Pi Pico (con MicroPython) | 1 | Il cervello del circuito |
| 2 | Breadboard | 1 | La piastra bianca con i buchi |
| 3 | HC-SR04 | 1 | Sente quando qualcuno è vicino |
| 4 | YX5300 | 1 | Legge la musica dalla SD |
| 5 | microSD card | 1 | Contiene le tre canzoni |
| 6 | Speaker | 1 | Fa uscire la musica |
| 7 | Servo SG90 | 1 | Muove Babbo Natale |
| 8 | Resistenza 1k ohm | 1 | Protegge il Pico |
| 9 | Resistenza 2k ohm | 1 | Protegge il Pico |
| 10 | Jumper wires | 12-16 | I fili colorati |
| 11 | Cavo USB dati | 1 | Collega il Pico al computer |
| 12 | Alimentatore 5V | 0-1 | Solo se il servo spegne il Pico |

<div class="box tip">
<h3>Consiglio</h3>
<p>Usa fili di colori diversi: <span class="wire-red">rosso per il 5V</span>,
<span class="wire-blue">blu o nero per GND</span>, gli altri colori per i segnali.
Così capisci subito ogni filo.</p>
</div>

<div class="page-break"></div>

# 2. Regole d'oro

<div class="box warn">
<h3>Fermati e leggi</h3>
<ul>
<li>Tieni il cavo USB <b>staccato</b> mentre monti i fili.</li>
<li>Non collegare mai il pin <b>ECHO</b> del sensore direttamente a <b>GP14</b>.</li>
<li>Il filo <b>rosso</b> va solo al <b>5V</b>. Mai al 3V3.</li>
<li>Tutti i <b>GND</b> devono essere collegati insieme.</li>
<li>Chiedi a un adulto se senti odore di bruciato o vedi una scintilla.</li>
</ul>
</div>

# 3. La breadboard

Guarda la piastra: ha due linee lunghe per l'alimentazione e tanti buchi per i componenti.

<div class="figure">
<img src="img/board-map.svg" alt="Breadboard vista dall'alto con linee rosse e blu, canale centrale e fori">
<div class="caption">La linea rossa è il 5V. La linea blu è il GND. Il canale in mezzo separa le due metà.</div>
</div>

<div class="box">
<h3>Come funziona</h3>
<ul>
<li>Ogni <b>riga</b> di 5 buchi è collegata: i buchi della stessa riga si parlano.</li>
<li>Il <b>canale</b> in mezzo separa la parte sinistra dalla parte destra.</li>
<li>La linea <b>rossa</b> e la linea <b>blu</b> sono lunghe piste: ci attacchi il 5V e il GND.</li>
<li>La linea in alto e quella in basso <b>non</b> sono collegate: usa solo quella in alto.</li>
</ul>
</div>

<div class="page-break"></div>

# 4. I pin del Raspberry Pi Pico

Metti il Pico davanti a te con il connettore <b>USB verso sinistra</b>.
Il pin 1 è in alto a sinistra. Il pin 40 è in alto a destra.

<div class="figure">
<img src="img/pico-pinout.svg" alt="Pinout del Raspberry Pi Pico con i 40 pin e quelli usati evidenziati">
<div class="caption">I pin gialli sono quelli che usiamo. Gli altri restano liberi.</div>
</div>

| Pin del Pico | Nome | Lo usiamo per |
| --- | --- | --- |
| 1 | GP0 | Parlare con il YX5300 (TX) |
| 2 | GP1 | Ascoltare il YX5300 (RX) |
| 3 | GND | Linea blu |
| 19 | GP14 | Leggere il sensore (dopo la protezione) |
| 20 | GP15 | Dare il via al sensore |
| 21 | GP16 | Muovere il servo |
| 40 | VBUS | Linea rossa a 5V |

<div class="box tip">
<h3>Trucco</h3>
<p>Il pin 21 non è a sinistra: è in basso a destra. Il pin 40 è in alto a destra.
Se hai dubbi, guarda il disegno e la tabella.</p>
</div>

<div class="page-break"></div>

# 5. I pin dei componenti

| Componente | Pin | Significato |
| --- | --- | --- |
| HC-SR04 | VCC | 5V |
| HC-SR04 | TRIG | Il Pico gli dice di misurare |
| HC-SR04 | ECHO | Il sensore risponde (5V, da proteggere) |
| HC-SR04 | GND | 0V |
| YX5300 | VCC | 5V |
| YX5300 | GND | 0V |
| YX5300 | RX | Riceve i comandi dal Pico |
| YX5300 | TX | Manda i messaggi al Pico |
| YX5300 | SPK | Lo speaker |
| Servo | Rosso | 5V |
| Servo | Marrone o nero | GND |
| Servo | Arancione o giallo | Segnale da GP16 |

<div class="box warn">
<h3>Guarda le etichette</h3>
<p>I moduli YX5300 non sono tutti uguali. Cerca le scritte <b>VCC</b>,
<b>GND</b>, <b>RX</b>, <b>TX</b> stampate sulla scheda e collega quei pin.
Se il tuo modulo ha un jack per le cuffie, lo speaker va lì.</p>
</div>

<div class="page-break"></div>

# 6. Passo 1 - Accendi la breadboard

Prendi due fili: uno <span class="wire-red">rosso</span> e uno
<span class="wire-blue">blu</span>.

<div class="figure">
<img src="img/step1-power.svg" alt="Il Pico sulla breadboard con il filo rosso da VBUS alla linea rossa e il filo blu da GND alla linea blu">
<div class="caption">Il filo rosso porta il 5V alla linea rossa. Il filo blu porta il GND alla linea blu.</div>
</div>

1. Infila un filo <span class="wire-red">rosso</span> nel pin **40 VBUS** del Pico.
2. Infila l'altro capo nella **linea rossa** della breadboard.
3. Infila un filo <span class="wire-blue">blu</span> nel pin **3 GND** del Pico.
4. Infila l'altro capo nella **linea blu** della breadboard.

<div class="box tip">
<h3>Adesso hai</h3>
<p>La linea rossa è 5V. La linea blu è GND. Tutto il resto si collega a queste due linee.</p>
</div>

<div class="page-break"></div>

# 7. Passo 2 - Monta il sensore HC-SR04

Il sensore ha 4 pin: <b>VCC</b>, <b>TRIG</b>, <b>ECHO</b>, <b>GND</b>.

<div class="figure">
<img src="img/step2-sensor.svg" alt="Il sensore HC-SR04 sulla breadboard con le resistenze 1k e 2k e i fili colorati">
<div class="caption">Il filo giallo va a GP15 (TRIG). Il filo verde porta ECHO a GP14 passando dalle resistenze.</div>
</div>

1. Infila il sensore nella breadboard, con i pin verso il basso.
2. Collega **VCC** alla linea rossa.
3. Collega **GND** alla linea blu.
4. Collega **TRIG** al pin **20 GP15** del Pico con un filo giallo.
5. Infila la resistenza da **1k** tra il pin **ECHO** e una riga libera. Chiama quella riga **NODO**.
6. Infila la resistenza da **2k** tra **NODO** e la linea blu.
7. Collega **NODO** al pin **19 GP14** del Pico con un filo verde.

<div class="box warn">
<h3>Attenzione</h3>
<p>Il pin ECHO manda 5V. Il Pico vuole massimo 3,3V. Le due resistenze abbassano la
tensione. Senza di loro il Pico si può rompere.</p>
</div>

<div class="page-break"></div>

# 8. Passo 3 - Monta il modulo musicale

Il YX5300 ha i pin <b>VCC</b>, <b>GND</b>, <b>RX</b>, <b>TX</b> e i contatti per lo speaker.

<div class="figure">
<img src="img/step3-audio.svg" alt="Il modulo YX5300 sulla breadboard con RX e TX collegati a GP0 e GP1 e lo speaker">
<div class="caption">RX e TX si incrociano: GP0 va a RX, TX va a GP1. Lo speaker si collega al modulo.</div>
</div>

1. Collega **VCC** alla linea rossa.
2. Collega **GND** alla linea blu.
3. Collega **RX** del modulo al pin **1 GP0** del Pico.
4. Collega **TX** del modulo al pin **2 GP1** del Pico.
5. Collega lo **speaker** al modulo: jack o morsetti SPK.

<div class="box tip">
<h3>RX e TX si incrociano</h3>
<p>Il TX del Pico va al RX del modulo. Il TX del modulo va al RX del Pico.
Se li colleghi dritti, la musica non parte.</p>
</div>

## La scheda SD

1. Formatta la microSD in **FAT32**.
2. Crea una cartella chiamata **01**.
3. Copia dentro i file **001jbl.mp3**, **002its.mp3** e **003let.mp3** (li trovi nella cartella `mp3` del progetto).
4. Infila la SD nel YX5300.

<div class="page-break"></div>

# 9. Passo 4 - Monta il servo

Il servo ha tre fili. Il colore dice a cosa serve.

<div class="figure">
<img src="img/step4-servo.svg" alt="Il servo SG90 collegato alla breadboard con filo arancione a GP16, rosso al 5V e marrone a GND">
<div class="caption">Arancione = segnale su GP16. Rosso = 5V. Marrone = GND.</div>
</div>

1. Collega il filo **rosso** alla linea rossa.
2. Collega il filo **marrone** o **nero** alla linea blu.
3. Collega il filo **arancione** o **giallo** al pin **21 GP16** del Pico.
4. Fissa il servo con nastro o viti, in modo che non si muova.

<div class="box warn">
<h3>Se il Pico si spegne</h3>
<p>Il servo usa tanta corrente quando parte. Se il Pico si riavvia, usa un
alimentatore 5V separato solo per il servo. Unisci il suo GND al GND del Pico.
Chiedi aiuto a un adulto.</p>
</div>

<div class="page-break"></div>

# 10. Controllo finale dei fili

Prima di accendere, controlla ogni filo. Segui la tabella dall'alto verso il basso.

| N. | Da | A |
| --- | --- | --- |
| 1 | Pico VBUS (pin 40) | Linea ROSSA |
| 2 | Pico GND (pin 3) | Linea BLU |
| 3 | HC-SR04 VCC | Linea ROSSA |
| 4 | HC-SR04 GND | Linea BLU |
| 5 | HC-SR04 TRIG | Pico GP15 (pin 20) |
| 6 | HC-SR04 ECHO | Resistenza 1k |
| 7 | Dopo la 1k (NODO) | Pico GP14 (pin 19) |
| 8 | NODO | Resistenza 2k |
| 9 | Dopo la 2k | Linea BLU |
| 10 | YX5300 VCC | Linea ROSSA |
| 11 | YX5300 GND | Linea BLU |
| 12 | YX5300 RX | Pico GP0 (pin 1) |
| 13 | YX5300 TX | Pico GP1 (pin 2) |
| 14 | Servo filo rosso | Linea ROSSA |
| 15 | Servo filo marrone | Linea BLU |
| 16 | Servo filo arancione | Pico GP16 (pin 21) |
| 17 | YX5300 SPK | Speaker |

<div class="box">
<h3>Prima di accendere</h3>
<ul>
<li>Nessun filo è staccato.</li>
<li>Il filo rosso non tocca mai un pin di segnale.</li>
<li>Il GND del Pico, del sensore, del modulo e del servo sono tutti sulla linea blu.</li>
<li>La SD è dentro il YX5300.</li>
<li>Lo speaker è collegato.</li>
</ul>
</div>

<div class="page-break"></div>

# 11. Accendi e prova

<div class="figure">
<img src="img/flash.svg" alt="Il Pico collegato al computer e i comandi make flash e make logs">
<div class="caption">Collega il Pico, copia il firmware con make flash e guarda i messaggi con make logs.</div>
</div>

1. Collega il cavo USB al Pico e al computer.
2. Apri il terminale nella cartella del progetto.
3. Se non hai `mpremote`, installalo: `python3 -m pip install mpremote`.
4. Se il Pico è nuovo, chiedi a un adulto di installare MicroPython (file `.uf2`).
5. Copia il firmware sul Pico: `make flash`. Il Pico si riavvia: il servo va al centro e resta zitto.
6. Apri i messaggi: `make logs`.
7. Avvicina una mano al sensore a **meno di 10 cm**.
8. Dovresti sentire la canzone 001 e vedere il servo muoversi.
9. Dopo circa 30 secondi la musica si ferma e il servo torna al centro.
10. Ripeti la prova: le canzoni devono seguire l’ordine 1, 2, 3 e poi di nuovo 1.

<div class="box tip">
<h3>Cosa scrive il terminale</h3>
<pre><code>***** Oh Oh Oh !!! Santa Claus is Coming to Town !!! *****
[Singing track N]
Santa Claus is waiting outside...</code></pre>
</div>

<div class="page-break"></div>

# 12. Cosa succede dentro

| Momento | Cosa fa il programma |
| --- | --- |
| IDLE | Il sensore misura. Il servo è fermo al centro e non ronza. |
| DETECTED | Qualcuno è vicino: parte la canzone successiva nella sequenza `001` → `002` → `003` → `001`. |
| PLAYING | Il servo va a sinistra e a destra per 30 secondi. |
| Ritorno | La musica si ferma, il servo torna al centro e tutto ricomincia. |

# 13. Se qualcosa non funziona

| Problema | Cosa controllare |
| --- | --- |
| Il terminale non mostra niente | Cavo USB dati, `main.py` copiato, `make flash` rifatto |
| `mpremote` non si trova | `python3 -m pip install mpremote` |
| La musica non parte | SD in FAT32, cartella `01`, file `001jbl.mp3`, `002its.mp3` e `003let.mp3`, RX e TX incrociati |
| Il sensore dà sempre errore | ECHO passa dalle resistenze, VCC a 5V, TRIG e ECHO non scambiati |
| Il Pico si riavvia quando il servo parte | Servo su alimentatore 5V separato, GND in comune |
| Il servo ronza da fermo | Aspetta 1 secondo: il firmware toglie il segnale. Se continua, rifai `make flash` |
| Lo speaker gracchia | Abbassa il volume o controlla i fili dello speaker |

<div class="box tip">
<h3>Fatto!</h3>
<p>Se vedi il servo muoversi e senti la canzone, il circuito è pronto.
Metti Babbo Natale vicino al servo e buon Natale!</p>
</div>
