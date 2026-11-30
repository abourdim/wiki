# ESP32-CAM plugin board v5

A robot board for children's workshops. An ESP32-CAM plugs into it and drives:

- 2 motors through L9110 drivers
- 4 TX1812 NeoPixels
- 16 LEDs on two PCF8574A I²C expanders
- a 0.96" OLED
- a buzzer
- 3 buttons

A USB-C TP4056 charger charges a single lithium cell.

Article (FR/EN/AR): <https://abourdim.github.io/wiki/cam-plugin-v5-esphome-en.html>

## Folders

| Folder / file | What it is |
|---|---|
| `esp32_cam_plugin.kicad_pro`, `.kicad_sch`, `.kicad_pcb` | The KiCad 9 project (it opens in KiCad 10 too). Keep these, `fp-lib-table` and `fabrication-toolkit-options.json` at the top: KiCad and its plugins look for them here. |
| `lib/`, `kicad_parts/` | Project symbols, footprints and 3D models (`${KIPRJMOD}/kicad_parts/...`). |
| `3d_values/` | 3D models with the value printed on each resistor and capacitor, plus `values_3d_preview.png`. |
| `bom/` | Interactive BOM (`ibom.html`), written by the InteractiveHtmlBom plugin. |
| `production/` | JLCPCB files written by the Fabrication Toolkit plugin: gerber zip, `bom.csv`, `positions.csv`, `designators.csv`, `netlist.ipc`. |
| `gerber_esp32_cam_plugin/` | Gerbers. |
| `firmware/` | ESPHome 2026.7.3 firmware and `launch.sh`: check, install, compile, flash over USB or Wi-Fi, logs, production test, demos, battery test, find boards. Run `./launch.sh` for the menu. `esp32_cam_plugin.yaml` is the board set-up; the rest is in `packages/` (state, display, outputs, loops, scripts, controls, lights, sensors, camera). `demo.h` and `demo_logic.h` hold the C++ for the demos; `demo_logic.h` has no ESP32 code and is tested on a PC by `tests/run.sh`. `fixes_2026-11-30.html` is the log of the 30 Nov review, fixes and improvements. |
| `.github/workflows/firmware.yml` | On every push to `firmware/`: the PC tests and `esphome config`. |
| `simulator/` | The assembly bench: children place every part on the bare board and power it on in the browser (FR/EN/AR). `simulator/tools/README.md` explains how to rebuild it after a board change. |
| `business/` | `order.html`: what to order from LCSC for N boards, with stock and prices. `costing.html` and `costing_v5.xlsx`: cost per board, kit and robot, and the profit at a given price. |
| `laser/` | Laser files. `cut4.svg` is the latest board-shaped plate (`cut.svg` to `cut3.svg` are earlier versions), `BallCaster_W420.svg` is the caster template, `gerber_esp32_cam_plugin.lbrn2` is the LightBurn project. |
| `routing/` | Freerouting input files (`.dsn`) from the autorouting of the PCB. |
| `esp32_cam_plugin-backups/` | KiCad's automatic backups and older copies of the PCB. Not in git. |

## Common tasks

- **Edit the board:** open `esp32_cam_plugin.kicad_pro` in KiCad 9 or later.
- **Order PCBs:** run Fabrication Toolkit in the PCB editor, then upload `production/esp32_cam_plugin_v5.zip` to JLCPCB.
- **Order parts:** open `business/order.html`, set the number of boards, then click *Copy part list* and paste it into the LCSC BOM tool.
- **Flash the firmware:** run `cd firmware && ./launch.sh` (it needs Python 3.12+, or `uv` to fetch it, and keeps PlatformIO in `~/.platformio-esphome`). Copy `secrets.yaml.example` to `secrets.yaml` first, or let *Set Wi-Fi* write it, and never commit `secrets.yaml`. `launch.sh` adds the board keys to it (`api_key`, `ota_password`, `ap_password`); an empty value turns a password off.
- **Find a board:** each board is `esp32-cam-plugin-xxxxxx.local` (end of its MAC). Click a switch and the OLED shows its address, or run `./launch.sh boards`. Its fallback hotspot is `esp32-cam-plugin-xxxxxx fallback`.
- **Test the demo code on a PC:** `cd firmware && ./launch.sh pctest` (Turtle parser, Morse, JPEG size, drive mix; no board needed).
- **Price a kit:** open `business/costing.html` and edit the prices, minutes and selling prices. It keeps your edits in the browser. `costing_v5.xlsx` is the same costing as a spreadsheet.
- **Practise assembly:** open `simulator/assembly_bench.html`.

## Not in git

KiCad lock files (`~*.lck`), backups, `.before_*` snapshots, `firmware/secrets.yaml`, `firmware/.esphome/`, the battery logs `firmware/battery_*.csv` and `firmware/.last_board` (the board `launch.sh` used last).
