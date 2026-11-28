### Circuit Info

---

#### **Raspberry Pi Pico e HC-SR04 (Sensore a Ultrasuoni)**

* **`VCC`** dell'HC-SR04 → **`VBUS`** (5V) della Pico
* **`GND`** dell'HC-SR04 → **`GND`** della Pico
* **`TRIG`** dell'HC-SR04 → **`GP15`** della Pico
* **`ECHO`** dell'HC-SR04 → **`GP14`** della Pico

---

#### **Raspberry Pi Pico e YX5300 (Modulo MP3)**

* **`VCC`** dell'YX5300 → **`VBUS`** (5V) della Pico
* **`GND`** dell'YX5300 → **`GND`** della Pico
* **`RX`** dell'YX5300 → **`GP0`** (**`TX`** UART0) della Pico
* **`TX`** dell'YX5300 → **`GP1`** (**`RX`** UART0) della Pico

---

#### **Raspberry Pi Pico e Servo (SG90)**

* **`VCC`** del servo → **`VBUS`** (5V) della Pico (o alimentatore 5V separato con **`GND`** in comune)
* **`GND`** del servo → **`GND`** della Pico
* **`PWM`** (segnale) del servo → **`GP16`** della Pico

Il servo è comandato a 50 Hz (impulsi 500–2500 µs) e spazza tra 45° e 135° durante la
riproduzione; a riposo resta a 90° e il PWM viene disattivato per evitare ronzio (ADR-009).

---

#### **Libretto illustrato**

Il manuale passo-passo per montare il circuito è in
[`docs/playbooks/SCHEMATICS_it.pdf`](docs/playbooks/SCHEMATICS_it.pdf).
