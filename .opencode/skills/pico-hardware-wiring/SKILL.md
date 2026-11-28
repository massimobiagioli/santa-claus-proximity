---
name: pico-hardware-wiring
description: Use when wiring or troubleshooting the HC-SR04 ultrasonic sensor and the YX5300 MP3 module to the Raspberry Pi Pico, or when checking voltage levels and pin protection. Trigger on "wiring", "ECHO 5V", "voltage divider", "GP14", "GP15", "GP0", "GP1", "VBUS", "sensor does not read".
---

# Hardware wiring

The Pico runs at **3.3V** and its GPIOs are **not 5V-tolerant**. Respect voltage levels
before connecting anything.

## HC-SR04 (ultrasonic)

| HC-SR04 | Pico | Notes |
| --- | --- | --- |
| `VCC` | `VBUS` (5V) | the sensor requires 5V |
| `GND` | `GND` | common ground |
| `TRIG` | `GP15` | Pico output 3.3V, accepted by the sensor |
| `ECHO` | `GP14` | **5V output from the sensor → protect it** |

### ECHO protection (mandatory, ADR-008)

`ECHO` can carry 5V. Insert a resistor divider toward 3.3V, for example:

```
ECHO ──[ 1kΩ ]──┬── GP14
                │
             [ 2kΩ ]
                │
               GND
```

The voltage on `GP14` drops to ~3.3V. Alternatively use a level shifter. **Never**
connect `ECHO` directly to `GP14`.

## YX5300 (MP3 module)

| YX5300 | Pico | Notes |
| --- | --- | --- |
| `VCC` | `VBUS` (5V) | module power |
| `GND` | `GND` | common ground |
| `RX` | `GP0` | Pico UART0 TX |
| `TX` | `GP1` | Pico UART0 RX |

TX and RX are **crossed**: the module TX goes to the Pico RX and vice versa.
UART0, 9600 baud, 8N1.

## Servo (SG90 class)

The servo signal goes to `GP16`, its power to 5V and its `GND` common with the Pico.
Keep servo current peaks away from `VBUS` if the Pico resets. Full wiring, PWM parameters
and the quiet-rest constraint are in the `servo-motion` skill (ADR-009).

## Common ground

All `GND` lines (Pico, HC-SR04, YX5300) must be common, otherwise communication is
unstable.

## Debug checklist

- [ ] `VBUS` provides 5V and the sensor is powered.
- [ ] `ECHO` goes through the divider (not direct).
- [ ] YX5300 TX/RX are crossed.
- [ ] Servo on `GP16`, powered at 5V, `GND` common (`servo-motion` skill).
- [ ] Common GND across all modules.
- [ ] SD card inserted in the YX5300 and formatted (ADR-007).
- [ ] No loose cables on pins `GP0`, `GP1`, `GP14`, `GP15`.

## Do not

- Do not power 5V modules from `3V3`.
- Do not change pins without a new ADR (pinout fixed in ADR-002/ADR-003/ADR-009).
- Do not test `ECHO` directly "just to check": the risk of damage is real.

See also: `README.md`, ADR-008.
