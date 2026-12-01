#!/usr/bin/env bash
# launch.sh - a friendly helper to build, flash and test the ESP32-CAM plugin board.
#
#   ./launch.sh            show the menu
#   ./launch.sh <step>     run one step directly, for example: ./launch.sh compile
#
# Steps: check install wifi config compile usb ota logs open test clean all prodtest demo battery pctest boards
#        doctor control find class ota-all robot help
#   ./launch.sh robot <board> <command>   any robot.py command, e.g. ./launch.sh robot last status
#
# Every command is printed (after a ▶) before it runs, so you can see
# exactly what the computer is doing.
# Overrides: BOARD_IP=192.168.1.42  PORT=COM5  ESPHOME_VERSION=2026.7.3

set -u
cd "$(dirname "$0")" || exit 1

YAML="esp32_cam_plugin.yaml"
NAME="esp32-cam-plugin"
ESPHOME_VERSION="${ESPHOME_VERSION:-2026.7.3}"
VENV="$HOME/esphome-venv"
BOARD="${BOARD_IP:-${ROBOT_IP:-}}"   # board address (IP or esp32-cam-plugin-xxxxxx), or BOARD_IP=192.168.1.42
PORT="${PORT:-}"

# ---------------------------------------------------------------- Colours
if [ -t 1 ]; then
  OFF=$'\e[0m'; BOLD=$'\e[1m'; DIM=$'\e[2m'
  RED=$'\e[31m'; GREEN=$'\e[32m'; YELLOW=$'\e[33m'; BLUE=$'\e[34m'
  MAGENTA=$'\e[35m'; CYAN=$'\e[36m'; WHITE=$'\e[97m'
else
  OFF=""; BOLD=""; DIM=""; RED=""; GREEN=""; YELLOW=""; BLUE=""
  MAGENTA=""; CYAN=""; WHITE=""
fi

ok()    { printf '%s  ✅ %s%s\n' "$GREEN$BOLD" "$*" "$OFF"; }
bad()   { printf '%s  ❌ %s%s\n' "$RED$BOLD" "$*" "$OFF"; }
warn()  { printf '%s  ⚠️  %s%s\n' "$YELLOW$BOLD" "$*" "$OFF"; }
info()  { printf '%s  👉 %s%s\n' "$CYAN" "$*" "$OFF"; }
title() { printf '\n%s%s %s %s\n\n' "$MAGENTA$BOLD" "━━━" "$*" "━━━$OFF"; }

# Print a command in bright colours, then run it.
show_cmd() {
  local s="" a
  for a in "$@"; do
    case "$a" in *" "*) s+=" \"$a\"" ;; *) s+=" $a" ;; esac
  done
  s="${s//$HOME/\~}"
  printf '%s  ▶%s%s\n' "$BOLD$YELLOW" "$WHITE$s" "$OFF"
}
run() {
  show_cmd "$@"
  "$@"
  local rc=$?
  if [ $rc -ne 0 ]; then bad "That command failed (code $rc)"; fi
  return $rc
}

ask_yes() {   # ask_yes "question" -> 0 for yes
  local a
  read -r -p "${BOLD}${BLUE}  ❓ $1 [y/N] ${OFF}" a
  [[ "$a" =~ ^[yYoO] ]]
}
pause() { read -r -p "${DIM}  Press Enter to go back to the menu...${OFF}" _; }

# ---------------------------------------------------------------- Helpers
case "$(uname -s)" in
  MINGW*|MSYS*|CYGWIN*) WINDOWS=1 ;;
  *) WINDOWS=0 ;;
esac

# The Python used to make the ESPHome folder. On Windows it must be a normal
# Windows Python (python.org): MSYS2's own python3 makes a different kind of
# folder, and ESPHome cannot build with it. The Windows Store "python3" stub
# is skipped too (it prints nothing useful).
PY=()
MSYS_PY=""
WINHOME=""
if [ "$WINDOWS" = 1 ]; then
  # The Windows user folder (C:\Users\<name>). An MSYS2 shell may hide
  # USERPROFILE, so ask Windows itself when it is missing.
  if [ -n "${USERPROFILE:-}" ]; then
    WINHOME="$(cygpath -u "$USERPROFILE")"
  else
    WINHOME="$(powershell.exe -NoProfile -Command '[Environment]::GetFolderPath("UserProfile")' 2>/dev/null | tr -d '\r')"
    [ -n "$WINHOME" ] && WINHOME="$(cygpath -u "$WINHOME")"
  fi
  [ -d "$WINHOME" ] || WINHOME="/c/Users/$USER"
  # ESP-IDF / PlatformIO tools refuse to run without these Windows variables
  if [ -z "${USERPROFILE:-}" ] && [ -d "$WINHOME" ]; then
    export USERPROFILE; USERPROFILE="$(cygpath -w "$WINHOME")"
    export LOCALAPPDATA="${LOCALAPPDATA:-$USERPROFILE\\AppData\\Local}"
    export APPDATA="${APPDATA:-$USERPROFILE\\AppData\\Roaming}"
  fi

  try_py() {   # try_py <command...>: keep it if it is a Windows Python
    local plat
    # Windows Python 3.12+ only (ESPHome 2026.7 needs 3.12)
    plat="$("$@" -c 'import sys, sysconfig; print(sysconfig.get_platform() if sys.version_info >= (3, 12) else "old")' 2>/dev/null | tr -d '\r')"
    [ "$plat" = old ] && return 1
    case "$plat" in
      win-*) PY=("$@"); return 0 ;;
      ?*)    MSYS_PY="$1" ;;
    esac
    return 1
  }
  # 1. on the PATH (Git Bash usually has these)
  for c in py python python3; do
    command -v "$c" >/dev/null 2>&1 || continue
    if [ "$c" = py ]; then try_py py -3.12 && break; else try_py "$c" && break; fi
  done
  # 2. the usual python.org install folders (MSYS2 shells don't see them)
  if [ ${#PY[@]} -eq 0 ]; then
    for f in "$WINHOME"/AppData/Local/Programs/Python/Launcher/py.exe \
             $(ls -d "$WINHOME"/AppData/Local/Programs/Python/Python3*/python.exe 2>/dev/null | sort -rV) \
             $(ls -d /c/Program\ Files/Python3*/python.exe 2>/dev/null | sort -rV | tr ' ' '?'); do
      f="${f//\?/ }"
      [ -x "$f" ] || continue
      case "$f" in */py.exe) try_py "$f" -3 && break ;; *) try_py "$f" && break ;; esac
    done
  fi
else
  # ESPHome 2026.7 needs Python 3.12 or newer: take the newest one installed
  for c in python3.14 python3.13 python3.12 python3 python; do
    command -v "$c" >/dev/null 2>&1 || continue
    if "$c" -c 'import sys; sys.exit(0 if sys.version_info >= (3, 12) else 1)' 2>/dev/null; then
      PY=("$c"); break
    fi
    [ -z "$MSYS_PY" ] && MSYS_PY="$c"      # remember an older one, for the help text
  done
fi
# No Python 3.12+ here: uv (https://docs.astral.sh/uv/) can fetch one just for ESPHome
UV="$(command -v uv 2>/dev/null || { [ -x "$HOME/.local/bin/uv" ] && echo "$HOME/.local/bin/uv"; })"

# PlatformIO keeps its tools in its own folder, not the shared ~/.platformio:
# when ESPHome switches toolchain it deletes packages there, for every project.
if [ "$WINDOWS" = 1 ] && [ -n "$WINHOME" ]; then PIO_HOME_DEFAULT="$WINHOME/.platformio-esphome"
else PIO_HOME_DEFAULT="$HOME/.platformio-esphome"; fi
export PLATFORMIO_CORE_DIR="${PLATFORMIO_CORE_DIR:-$PIO_HOME_DEFAULT}"

# The ESPHome folder (venv). On Windows it lives in the Windows user folder,
# so Git Bash and MSYS2 (which have different home folders) share one copy.
# Programs inside it: bin/ on Linux and macOS, Scripts/ on Windows.
if [ "$WINDOWS" = 1 ] && [ -d "$WINHOME" ]; then
  VENV="$WINHOME/esphome-venv"
fi
if [ "$WINDOWS" = 1 ]; then VBIN="$VENV/Scripts"; EXE=".exe"; else VBIN="$VENV/bin"; EXE=""; fi
venv_broken() { [ -d "$VENV" ] && [ ! -x "$VBIN/python$EXE" ]; }

find_esphome() {
  if   [ -x "$VBIN/esphome$EXE" ];         then ESPHOME="$VBIN/esphome$EXE"
  elif command -v esphome >/dev/null 2>&1; then ESPHOME="$(command -v esphome)"
  else ESPHOME=""
  fi
}
find_esphome

# On Windows, Git Bash sets MSYSTEM and puts it back into every program it
# starts ("env -u" can't remove it). The build tools see it and build nothing,
# while ESPHome still says "Successfully compiled". So on Windows, esphome is
# started by a tiny Python step that deletes MSYSTEM first.
NOMSYS='import os, subprocess, sys; os.environ.pop("MSYSTEM", None); sys.exit(subprocess.call(sys.argv[1:]))'
esp_quiet() {   # esp_quiet <args>: run esphome <args>
  if [ "$WINDOWS" = 1 ]; then "$(esphome_python)" -c "$NOMSYS" "$ESPHOME" "$@"
  else "$ESPHOME" "$@"; fi
}
esp_run() {     # esp_run <args>: show "esphome <args>", then run it
  show_cmd esphome "$@"
  [ "$WINDOWS" = 1 ] && printf '%s     (Windows: started without MSYSTEM, so the build really happens)%s\n' "$DIM" "$OFF"
  esp_quiet "$@"
  local rc=$?
  if [ $rc -ne 0 ]; then bad "That command failed (code $rc)"; fi
  return $rc
}

# The Python that ESPHome runs on (it brings pyserial and PlatformIO)
esphome_python() {
  if [ -x "$VBIN/python$EXE" ]; then echo "$VBIN/python$EXE"
  elif [ "$WINDOWS" = 1 ] && [ -x "$(dirname "$(dirname "$ESPHOME")")/python.exe" ]; then
    echo "$(dirname "$(dirname "$ESPHOME")")/python.exe"
  else echo "${PY[0]:-python}"
  fi
}

no_python_help() {
  if [ "$WINDOWS" = 1 ]; then
    [ -n "$MSYS_PY" ] && warn "Only MSYS2's Python was found ($MSYS_PY): ESPHome can't build with it"
    info "Install Python from python.org (tick 'Add python.exe to PATH')"
  else
    [ -n "$MSYS_PY" ] && warn "$MSYS_PY is older than Python 3.12, which ESPHome $ESPHOME_VERSION needs"
    info "Install uv (curl -LsSf https://astral.sh/uv/install.sh | sh): Install then fetches Python 3.12 by itself"
    info "or install python3.12 and python3.12-venv"
  fi
}

need_esphome() {
  if [ -z "$ESPHOME" ]; then
    bad "ESPHome is not installed yet."
    info "Choose 2 (Install) first."
    return 1
  fi
}

need_secrets() {
  if [ ! -s secrets.yaml ] || grep -q "YourWiFi" secrets.yaml; then
    bad "No Wi-Fi settings yet (secrets.yaml is missing)."
    info "Choose 3 (Set Wi-Fi) first."
    return 1
  fi
}

# The board's keys live next to the Wi-Fi settings in secrets.yaml. Missing ones
# are made here once, and kept: a new OTA password would lock out every board
# already flashed (they would need a USB flash again).
ensure_keys() {
  [ -s secrets.yaml ] || return 0
  local py added=""
  py="$(esphome_python)"
  [ -n "$(tail -c1 secrets.yaml)" ] && echo >> secrets.yaml     # end with a new line
  if ! grep -q '^api_key:' secrets.yaml; then
    echo "api_key: \"$("$py" -c 'import base64, os; print(base64.b64encode(os.urandom(32)).decode())')\"" >> secrets.yaml
    added+=" api_key"
  fi
  if ! grep -q '^ota_password:' secrets.yaml; then
    echo "ota_password: \"$("$py" -c 'import secrets; print(secrets.token_hex(12))')\"" >> secrets.yaml
    added+=" ota_password"
  fi
  if ! grep -q '^ap_password:' secrets.yaml; then   # easy to type from the OLED: no 0/o, 1/l
    echo "ap_password: \"$("$py" -c 'import secrets; print("".join(secrets.choice("abcdefghjkmnpqrstuvwxyz23456789") for _ in range(10)))')\"" >> secrets.yaml
    added+=" ap_password"
  fi
  chmod 600 secrets.yaml 2>/dev/null
  if [ -n "$added" ]; then
    ok "Made new board keys in secrets.yaml:$added"
    info "An empty value (\"\") turns a password off: ota_password, ap_password"
  fi
  if grep -qE '^ota_password: *"[^"]+"' secrets.yaml; then
    warn "Keep secrets.yaml safe (not in git): the boards only accept Wi-Fi updates with its ota_password"
  fi
}

# Firmware built by PlatformIO, only if newer than every source file: the
# config and its packages/, the Wi-Fi settings and keys, and the included files
# (demo.h, demo_logic.h, drive.js, ...).
firmware_file() {
  local f=".esphome/build/$NAME/.pioenvs/$NAME/firmware.factory.bin" src
  [ -f "$f" ] || f=".esphome/build/$NAME/.pioenvs/$NAME/firmware.bin"
  [ -f "$f" ] || return 1
  for src in "$YAML" packages/*.yaml secrets.yaml *.h *.js *.webp; do
    [ -f "$src" ] && [ "$src" -nt "$f" ] && return 1
  done
  echo "$f"
}

# USB serial adapters only (skips Intel AMT, Bluetooth and built-in COM ports)
usb_ports() {
  "$(esphome_python)" - 2>/dev/null <<'EOF' | tr -d '\r'
from serial.tools import list_ports
for p in list_ports.comports():
    if p.vid is not None:
        print(f"{p.device}\t{p.description}")
EOF
}

# Boards on this network (mDNS): one "name<TAB>ip" line per esp32-cam-plugin-xxxxxx
find_boards() {
  "$(esphome_python)" - 2>/dev/null <<'EOF' | tr -d '\r'
import time
from zeroconf import ServiceBrowser, Zeroconf
# 1. collect the names the boards announce, 2. ask each one for its address.
# An ESP32 often misses an mDNS question, so each board is asked up to 4 times.
KIND = "_esphomelib._tcp.local."
names = set()
class Listener:
    def add_service(self, zc, kind, name):
        names.add(name)
    update_service = add_service
    def remove_service(self, *args):
        pass
zc = Zeroconf()
ServiceBrowser(zc, KIND, Listener())
time.sleep(3)
for name in sorted(names):
    short = name.split(".")[0]
    if not short.startswith("esp32-cam-plugin"):
        continue
    for attempt in range(4):
        info = zc.get_service_info(KIND, name, 2500)
        if info and info.parsed_addresses():
            print(f"{short}\t{info.parsed_addresses()[0]}")
            break
    else:
        print(f"{short}\t(no answer, try again)")
zc.close()
EOF
}

LAST_BOARD_FILE=".last_board"   # the board used last time (not in git)

ask_board() {   # each board has its own name (esp32-cam-plugin-xxxxxx)
  local a lines pick
  if [ -z "$BOARD" ] && [ -s "$LAST_BOARD_FILE" ]; then BOARD="$(cat "$LAST_BOARD_FILE")"; fi
  if [ -z "$BOARD" ]; then                       # nothing known yet: look on the network
    info "Looking for boards on the network (3 s)..."
    mapfile -t lines < <(find_boards)
    if [ ${#lines[@]} -eq 1 ]; then
      BOARD="${lines[0]%%$'\t'*}.local"
    elif [ ${#lines[@]} -gt 1 ]; then
      info "Several boards found:"
      select pick in "${lines[@]}"; do [ -n "$pick" ] && break; done
      BOARD="${pick%%$'\t'*}.local"
    fi
  fi
  while true; do
    read -r -p "${BOLD}${BLUE}  ❓ Board address: IP or name on the OLED (click a switch), Enter = keep${BOARD:+ [$BOARD]}: ${OFF}" a
    [ -n "$a" ] && BOARD="$a"
    [ -n "$BOARD" ] && break
  done
  case "$BOARD" in *.*|*:*) ;; *) BOARD="$BOARD.local" ;; esac   # esp32-cam-plugin-a1b2c3 -> .local
  printf '%s\n' "$BOARD" > "$LAST_BOARD_FILE"
}

do_boards() {
  title "🔎 Boards on this network"
  need_esphome || return 1
  local lines l
  mapfile -t lines < <(find_boards)
  if [ ${#lines[@]} -eq 0 ]; then
    warn "No board found. Is it on, and on the same Wi-Fi as this computer?"
    info "Its address is on the OLED: click a switch."
    return 1
  fi
  for l in "${lines[@]}"; do ok "${l%%$'\t'*}.local   ${l#*$'\t'}"; done
  [ -s "$LAST_BOARD_FILE" ] && info "Last board used: $(cat "$LAST_BOARD_FILE")"
}

# ---------------------------------------------------------------- Steps
do_check() {
  title "🔍 Check install"
  local problems=0 v

  printf '%s  OS: %s%s\n' "$DIM" "$(uname -sr)" "$OFF"
  if [ ${#PY[@]} -gt 0 ]; then
    ok "Python found: $("${PY[@]}" -c 'import sys; print("Python %d.%d.%d" % sys.version_info[:3], sys.executable)' 2>&1)"
  elif [ -n "$UV" ]; then
    ok "No Python 3.12+, but uv is there: Install fetches one ($UV)"
  else
    bad "No Python 3.12 or newer"; no_python_help; problems=$((problems + 1))
  fi
  ok "PlatformIO folder: ${PLATFORMIO_CORE_DIR/$HOME/\~} (not the shared ~/.platformio)"

  if venv_broken; then
    bad "The ESPHome folder ${VENV/$HOME/\~} is broken (made by another Python). Install can rebuild it"
    problems=$((problems + 1))
  elif [ -d "$VENV" ]; then ok "ESPHome folder found: ${VENV/$HOME/\~}"
  else warn "No ESPHome folder at ${VENV/$HOME/\~} (Install makes it)"; fi

  if [ -n "$ESPHOME" ]; then
    show_cmd esphome version
    v="$(esp_quiet version 2>/dev/null | sed 's/.*: //; s/.* //' | tr -d '\r')"
    if [ "$v" = "$ESPHOME_VERSION" ]; then ok "ESPHome $v (the right version)"
    else bad "ESPHome is $v, but this board needs $ESPHOME_VERSION"; problems=$((problems + 1)); fi
    if v="$("$(esphome_python)" -c 'import platformio; print(platformio.__version__)' 2>/dev/null | tr -d '\r')"; then
      ok "PlatformIO $v (builds the firmware)"
    else
      bad "PlatformIO is missing (Install adds it)"; problems=$((problems + 1))
    fi
  else
    bad "ESPHome is not installed"; problems=$((problems + 1))
  fi

  if [ "$WINDOWS" = 1 ]; then
    ok "Windows: esphome is started without MSYSTEM, so compiling works"
  elif [ "$(uname -s)" = Darwin ] || id -nG | grep -qw dialout; then ok "You may use USB ports"
  else bad "You are not in the dialout group yet (Install can fix it)"; problems=$((problems + 1)); fi

  local ports; ports="$(usb_ports)"
  if [ -n "$ports" ]; then ok "USB board found:"; printf '%s\n' "$ports" | sed 's/^/        /'
  else
    warn "No USB board plugged in (only needed for the first flash)"
    [ "$WINDOWS" = 1 ] && info "Plugged in but no COM port? Install the CH340 or CP210x driver."
  fi

  if need_secrets >/dev/null; then
    ok "Wi-Fi settings found (network: $(sed -n 's/^wifi_ssid: *"\(.*\)"$/\1/p' secrets.yaml))"
  else bad "Wi-Fi settings missing (choose 3)"; problems=$((problems + 1)); fi

  local bin; bin="$(firmware_file)"
  if [ -n "$bin" ]; then ok "Fresh firmware: $bin ($(( $(wc -c < "$bin") / 1024 )) kB)"
  else info "No fresh firmware yet (choose 5)"; fi

  echo
  if [ $problems -eq 0 ]; then ok "Everything is ready! 🎉"
  else warn "$problems thing(s) to fix"; fi
}

do_install() {
  title "📦 Install"
  if [ ${#PY[@]} -eq 0 ] && [ -z "$UV" ]; then
    bad "No Python 3.12 or newer"
    no_python_help
    return 1
  fi
  if venv_broken; then
    warn "The ESPHome folder ${VENV/$HOME/\~} is broken: it was made by another Python."
    if ask_yes "Delete it and make a new one?"; then
      run rm -rf "$VENV" || return 1
    else
      return 1
    fi
  fi
  if [ ! -x "$VBIN/python$EXE" ]; then
    if [ ${#PY[@]} -gt 0 ]; then
      run "${PY[@]}" -m venv "$VENV" || { [ "$WINDOWS" = 1 ] || info "Try: sudo apt install python3.12-venv"; return 1; }
    else   # uv downloads Python 3.12 for this folder only
      run "$UV" venv --seed --python 3.12 "$VENV" || return 1
    fi
  else
    ok "ESPHome folder already there"
  fi
  run "$VBIN/python$EXE" -m pip install --upgrade pip || return 1
  run "$VBIN/python$EXE" -m pip install "esphome==$ESPHOME_VERSION" platformio || return 1
  find_esphome
  ok "ESPHome $ESPHOME_VERSION + PlatformIO installed"

  if [ "$WINDOWS" = 0 ] && [ "$(uname -s)" != Darwin ] && ! id -nG | grep -qw dialout; then
    echo
    info "To flash over USB you must be in the 'dialout' group. This needs the admin password."
    if ask_yes "Add $USER to dialout now?"; then
      run sudo usermod -aG dialout "$USER" && warn "Log out and log back in for this to work"
    fi
  fi
}

do_wifi() {
  title "📶 Set Wi-Fi"
  if need_secrets >/dev/null && ! ask_yes "Wi-Fi is already set. Change it?"; then return 0; fi
  info "The ESP32 only works on 2.4 GHz Wi-Fi (not 5 GHz)."
  local ssid pass
  read -r -p "${BOLD}${BLUE}  📶 Wi-Fi name: ${OFF}" ssid
  read -r -s -p "${BOLD}${BLUE}  🔑 Wi-Fi password (hidden): ${OFF}" pass; echo
  if [ -z "$ssid" ]; then bad "The name can't be empty"; return 1; fi
  ssid="${ssid//\\/\\\\}"; ssid="${ssid//\"/\\\"}"
  pass="${pass//\\/\\\\}"; pass="${pass//\"/\\\"}"
  printf '%s  ▶%s write secrets.yaml (password hidden)%s\n' "$BOLD$YELLOW" "$WHITE" "$OFF"
  # keep everything else in the file (the board keys: a new ota_password would lock out the boards)
  local rest=""
  [ -f secrets.yaml ] && rest="$(grep -v -e '^wifi_ssid:' -e '^wifi_password:' secrets.yaml)"
  { printf 'wifi_ssid: "%s"\nwifi_password: "%s"\n' "$ssid" "$pass"
    [ -n "$rest" ] && printf '%s\n' "$rest"; } > secrets.yaml
  chmod 600 secrets.yaml 2>/dev/null
  ok "Wi-Fi saved"
  ensure_keys
}

do_config() {
  title "🧪 Check config"
  need_esphome || return 1
  need_secrets || return 1
  ensure_keys
  web_js || return 1
  local log rc
  log="$(mktemp)"
  show_cmd esphome config "$YAML"
  esp_quiet config "$YAML" > "$log" 2>&1
  rc=$?
  if [ $rc -eq 0 ]; then
    ok "The config is valid"
  else
    if grep -q 'Failed config' "$log"; then sed -n '/Failed config/,$p' "$log"
    else tail -n 25 "$log"; fi
    bad "The config has a mistake (see above)"
  fi
  rm -f "$log"
  return $rc
}

# web_page.js = ESPHome's page script + drive.js (see make_web_js.py): rebuilt
# from the installed ESPHome, so the page on the board always matches it
web_js() {
  "$(esphome_python)" make_web_js.py || { bad "Could not write web_page.js"; return 1; }
}

do_compile() {
  title "🛠️  Compile"
  need_esphome || return 1
  need_secrets || return 1
  ensure_keys
  web_js || return 1
  info "The first time takes 5-15 minutes (PlatformIO downloads its tools). Time for a snack 🍪"
  esp_run compile "$YAML" || return 1
  local bin; bin="$(firmware_file)"
  if [ -n "$bin" ]; then
    ok "Firmware ready: $bin ($(( $(wc -c < "$bin") / 1024 )) kB)"
  else
    bad "ESPHome said OK but made no firmware file"
    return 1
  fi
}

ensure_compiled() {
  if [ -n "$(firmware_file)" ]; then return 0; fi
  info "No fresh firmware yet, compiling first."
  do_compile
}

do_usb() {
  title "🔌 Flash over USB"
  need_esphome || return 1
  ensure_compiled || return 1

  echo
  printf '%s  Get the board ready:%s\n' "$BOLD$WHITE" "$OFF"
  printf '%s   1. ⚡ Motors unpowered (wheels must not spin on the desk)%s\n' "$YELLOW" "$OFF"
  printf '%s   2. 🔌 ESP32-CAM on its ESP32-CAM-MB programmer, or a 3.3 V USB-serial%s\n' "$YELLOW" "$OFF"
  printf '%s      adapter on U0R / U0T (these pins are also the board I2C bus)%s\n' "$YELLOW" "$OFF"
  printf '%s   3. 🔘 Boot mode: hold BOOT (SW1, IO0 to GND), tap RESET, release BOOT%s\n' "$YELLOW" "$OFF"
  printf '%s      (the ESP32-CAM-MB usually does this by itself)%s\n' "$DIM" "$OFF"
  read -r -p "${DIM}  Press Enter when ready...${OFF}" _

  local lines port
  if [ -n "$PORT" ]; then
    port="$PORT"
  else
    mapfile -t lines < <(usb_ports)
    if [ ${#lines[@]} -eq 0 ]; then
      bad "No USB board found"
      info "Check the cable (some cables only charge) and the CH340 / CP210x driver."
      return 1
    elif [ ${#lines[@]} -eq 1 ]; then
      port="${lines[0]}"
    else
      info "Several USB boards found:"
      select port in "${lines[@]}"; do [ -n "$port" ] && break; done
    fi
    port="${port%%$'\t'*}"
  fi
  ok "Using $port"
  esp_run upload "$YAML" --device "$port" || {
    info "Retry in boot mode: hold BOOT while you tap RESET."
    return 1
  }
  ok "Flashed! 🎉"
  printf '%s   Now press RESET (without BOOT).%s\n' "$YELLOW$BOLD" "$OFF"
  info "The OLED shows the board's address after about 20 seconds."
  info "Serial logs are off (UART0 is the I2C bus): use 8 (Watch logs) over Wi-Fi."
}

do_ota() {
  title "📡 Update over Wi-Fi"
  need_esphome || return 1
  ensure_compiled || return 1
  ask_board
  esp_run upload "$YAML" --device "$BOARD" || return 1
  ok "Board updated! 🎉"
}

do_logs() {
  title "📜 Watch logs"
  need_esphome || return 1
  ask_board
  info "Press Ctrl+C to stop. The I2C scan (0x38, 0x39, 0x3C) is printed at boot."
  esp_run logs "$YAML" --device "$BOARD"
}

open_url() {
  if   [ "$WINDOWS" = 1 ];                  then run cmd.exe //c start "" "$1"
  elif command -v xdg-open >/dev/null 2>&1; then run xdg-open "$1"
  elif command -v open >/dev/null 2>&1;     then run open "$1"
  else info "Open this in your browser: $1"
  fi
}

do_open() {
  title "🌐 Open board page"
  ask_board
  open_url "http://$BOARD/"
  open_url "http://$BOARD:8080/"
  info "Test buttons are on the first page, video on the second."
}

press() {   # press "<button name>": press a web_server button
  local id   # ESPHome 2026 REST URLs use the entity name, URL-encoded
  id="$(printf '%s' "$1" | sed 's/%/%25/g; s/ /%20/g; s/:/%3A/g; s#/#%2F#g')"
  show_cmd curl -X POST "http://$BOARD/button/$id/press"
  if curl -s -f -m 5 -X POST -d "" "http://$BOARD/button/$id/press" >/dev/null; then ok "$1"
  else bad "$1 (no answer)"; return 1; fi
}

do_test() {
  title "🧰 Test the board"
  ask_board
  printf '%s  At boot the board beeps, shows R/G/B/W on the RGB LEDs, then chases the 16 LEDs.%s\n\n' "$DIM" "$OFF"
  printf '%s  Check each part:%s\n' "$BOLD$WHITE" "$OFF"
  printf '   [ ] 🖥️  OLED cycles 4 pages every 4 s:       %s(I2C IO3/IO1, 0x3C)%s\n'       "$DIM" "$OFF"
  printf '         Wi-Fi + IP, Drive L/R, LED count + test, Uptime + temp\n'
  printf '   [ ] 🟡 8 yellow LEDs D5..D12                %s(PCF8574A U3 @0x38)%s\n'       "$DIM" "$OFF"
  printf '   [ ] 🟢 8 green LEDs D14, D16..D22           %s(PCF8574A U5 @0x39)%s\n'       "$DIM" "$OFF"
  printf '   [ ] 🌈 4 RGB LEDs D3 > D2 > D1 > D4         %s(TX1812 on IO4)%s\n'           "$DIM" "$OFF"
  printf '   [ ] 🔔 Buzzer beep + melody                 %s(IO12)%s\n'                    "$DIM" "$OFF"
  printf '   [ ] ⚙️  Motor A forward / back               %s(L9110 U2, IO13/IO2, J1)%s\n' "$DIM" "$OFF"
  printf '   [ ] ⚙️  Motor B forward / back               %s(L9110 U4, IO15/IO14, J2)%s\n' "$DIM" "$OFF"
  printf '   [ ] 📷 Camera http://%s:8080/\n' "$BOARD"
  printf '   [ ] 🔘 SW1 / SW2 / SW3: click = beep + IP on the OLED, hold 1-2.5 s = self-test  %s(GPIO0)%s\n' "$DIM" "$OFF"
  printf '         hold 3-10 s = production test: %sthe wheels turn%s\n' "$YELLOW$BOLD" "$OFF"
  printf '   [ ] 🔋 Charge LEDs D13 red / D15 green      %s(TP4056, hardware only)%s\n\n' "$DIM" "$OFF"

  command -v curl >/dev/null 2>&1 || { info "Install curl to run the tests from here, or use the web page (9)."; return 0; }
  if ask_yes "Run the LED, RGB and buzzer tests now?"; then
    press "Test: all LEDs chase"; sleep 5
    press "Test: RGB colours";    sleep 3
    press "Test: buzzer beep";    sleep 1
    press "Test: buzzer melody"
  fi
  if ask_yes "Run the motor test? (wheels off the desk, motors powered)"; then
    press "Test: motors sequence"
  fi
}

urlenc() {   # urlenc "text": percent-encode for a URL (spaces, ':', '/', emoji ...)
  "$(esphome_python)" -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1], safe=""))' "$1" 2>/dev/null \
    || printf '%s' "$1" | sed 's/%/%25/g; s/ /%20/g; s/:/%3A/g; s/=/%3D/g'
}

do_prodtest() {
  title "🏭 Production test"
  ask_board
  command -v curl >/dev/null 2>&1 || { bad "curl is needed"; return 1; }
  info "Watch the board: LED bar, RGB, buzzer and each wheel get a turn (wheels off the desk)."
  show_cmd curl -X POST "http://$BOARD/button/Production%20test/press"
  curl -s -f -m 5 -X POST -d "" "http://$BOARD/button/Production%20test/press" >/dev/null || { bad "No answer from $BOARD"; return 1; }
  local r="" i
  for i in $(seq 1 30); do
    sleep 1
    r="$(curl -s -m 3 "http://$BOARD/text_sensor/Production%20test%20result" | sed -n 's/.*"state":"\([^"]*\)".*/\1/p')"
    [ -n "$r" ] && [ "$r" != "running" ] && break
  done
  case "$r" in
    PASS*) ok "$r" ;;
    "")    bad "No result (is the firmware up to date?)" ;;
    *)     bad "$r" ;;
  esac
}

do_demo() {
  title "🎮 Demo mode"
  ask_board
  local modes=("Off" "Explorer 🤖" "Moth 🦋" "Guard dog 🚨" "Follow 👋" "Turtle 🐢" "Sumo 🥊" "Max power ⚡") m
  info "Explorer drives alone, Moth follows light, Guard dog watches the camera,"
  info "Follow turns to your hand, Turtle runs the web page program, Sumo pushes."
  select m in "${modes[@]}"; do [ -n "$m" ] && break; done
  show_cmd curl -X POST "http://$BOARD/select/Demo%20mode/set?option=$m"
  if curl -s -f -m 5 -X POST -d "" "http://$BOARD/select/Demo%20mode/set?option=$(urlenc "$m")" >/dev/null; then
    ok "Demo mode: $m"
    [ "$m" != "Off" ] && info "Stop it any time with the Stop button on the web page."
  else
    bad "No answer from $BOARD"; return 1
  fi
}

# Battery test: start "Max power", then log the board every 30 s until it stops answering.
do_battery() {
  title "🔋 Battery test (max power until power off)"
  ask_board
  command -v curl >/dev/null 2>&1 || { bad "curl is needed"; return 1; }
  local st
  get_state() { curl -s -m 5 "http://$BOARD/$1" | sed -n 's/.*"state":"\([^"]*\)".*/\1/p'; }
  st="$(get_state "text_sensor/Last%20max-power%20run")"
  [ -n "$st" ] && info "Last result stored on the board: $st"
  cat <<EOF
  ${BOLD}${WHITE}Before you start:${OFF}
  ${YELLOW}  1. Charge with the board switched OFF (U6) until the TP4056 LED is green.
     2. Unplug USB-C, switch the board ON, wait for the IP on the OLED.
     3. LIFT THE ROBOT: the wheels run the whole test, forward, left, right, back,
        5 s each, at the Speed slider (Drive group, 20-100 %, change it any time).
        Optional: "Max power: buzzer" on the web page, and http://$BOARD:8080
        open on a PC to load the Wi-Fi too.
     4. Keep this PC awake. Stop the test any time with Ctrl+C (the board keeps going).${OFF}
EOF
  ask_yes "Start the max power test now?" || return 0
  show_cmd curl -X POST "http://$BOARD/select/Demo%20mode/set?option=Max%20power%20%E2%9A%A1"
  curl -s -f -m 5 -X POST -d "" "http://$BOARD/select/Demo%20mode/set?option=$(urlenc "Max power ⚡")" >/dev/null \
    || { bad "No answer from $BOARD"; return 1; }
  local log; log="battery_$(date +%Y%m%d_%H%M).csv"
  echo "time,elapsed_s,uptime_s,test_min,rssi_dbm,temp_c" > "$log"
  ok "Test started. Logging every 30 s to $log"
  local t0 now el up mins rssi temp miss=0 last_ok=0
  t0=$(date +%s)
  while true; do
    now=$(date +%s); el=$(( now - t0 ))
    up="$(curl -s -m 5 "http://$BOARD/sensor/Uptime" | sed -n 's/.*"value":\([0-9.]*\).*/\1/p')"
    if [ -n "$up" ]; then
      miss=0; last_ok=$el
      mins="$(get_state "sensor/Max%20power%20test%20minutes" | sed 's/ min//')"
      rssi="$(get_state "sensor/Wi-Fi%20RSSI" | sed 's/ dBm//')"
      temp="$(get_state "sensor/ESP32%20temperature" | sed 's/ .*//')"
      echo "$(date +%F\ %T),$el,${up%.*},$mins,$rssi,$temp" >> "$log"
      printf '\r  %s⏱  %02d:%02d:%02d  board up %ss  saved %s min  %s dBm  %s °C   %s' "$CYAN" \
        $((el / 3600)) $(((el / 60) % 60)) $((el % 60)) "${up%.*}" "${mins:-?}" "${rssi:-?}" "${temp:-?}" "$OFF"
    else
      miss=$((miss + 1))
      echo "$(date +%F\ %T),$el,,,," >> "$log"
      printf '\r  %s… no answer (%d)%s                                        ' "$YELLOW" "$miss" "$OFF"
      if [ $miss -ge 4 ]; then
        echo
        ok "The board stopped answering. Runtime on battery: $((last_ok / 3600)) h $(((last_ok / 60) % 60)) min (± 30 s)"
        info "Log: $log  ·  After recharging, the board shows its own count under 'Last max-power run'."
        return 0
      fi
    fi
    sleep 30
  done
}

do_clean() {
  title "🧹 Clean"
  need_esphome || return 1
  if ask_yes "Delete the build files? (the next compile will be slow)"; then
    esp_run clean "$YAML" && ok "All clean ✨"
  fi
}

do_all() {
  title "🚀 All: install, Wi-Fi, compile, flash, logs"
  if [ -z "$ESPHOME" ] || venv_broken; then do_install || return 1; fi
  need_secrets >/dev/null 2>&1 || do_wifi || return 1
  do_config && do_compile && do_usb && do_logs
}

do_help() {
  printf 'Usage: %s [step]\n\n' "$0"
  printf 'Steps: check install wifi config compile usb ota logs open test clean all prodtest demo battery pctest boards\n'
  printf '       doctor control find class ota-all robot   (robot = robot.py, e.g. %s robot last status)\n' "$0"
  printf 'Without a step, a menu is shown. Set BOARD_IP to skip typing the address, PORT to pick the USB port.\n'
}

# ---------------------------------------------------------------- robot.py: no browser needed
robot() {   # robot <args>: run robot.py (ESPHome's Python, or any Python 3)
  local py
  py="$(esphome_python)"
  command -v "$py" >/dev/null 2>&1 || [ -x "$py" ] || py="$(command -v python3 || command -v python)"
  [ -n "$py" ] || { bad "Python is needed (step 2 installs it)"; return 1; }
  show_cmd python robot.py "$@"
  "$py" robot.py "$@"
}

do_find() {
  title "🔎 Find the boards (no OLED needed)"
  robot find
}


sub_menu() {   # sub_menu "title" "label|command" ... : a numbered list, Enter = back
  local head="$1"; shift
  local items=("$@") i c
  while true; do
    title "$head"
    for i in "${!items[@]}"; do
      printf '  %s%2d%s  %s\n' "$CYAN$BOLD" $((i + 1)) "$OFF" "${items[i]%%|*}"
    done
    printf '  %s 0%s  ↩️  Back\n\n' "$WHITE$BOLD" "$OFF"
    read -r -p "${BOLD}  Pick a number: ${OFF}" c
    case "$c" in ""|0|q|Q) return 0 ;; esac
    if [[ "$c" =~ ^[0-9]+$ ]] && [ "$c" -ge 1 ] && [ "$c" -le ${#items[@]} ]; then
      eval "${items[c - 1]#*|}"
      pause
    else
      bad "Pick a number from the list"
    fi
  done
}

do_doctor() {
  ask_board
  sub_menu "📶 Wi-Fi doctor · $BOARD" \
    "🩺 Quick check: signal, lost packets, slow answers, restarts, camera|robot \"\$BOARD\" wifi check" \
    "👀 Watch: every 2 s, until Ctrl+C (walk the robot around; saved as CSV)|robot \"\$BOARD\" wifi watch" \
    "🎥 Load test: idle vs video (does the camera choke the Wi-Fi?)|robot \"\$BOARD\" wifi video" \
    "📻 Channels: which 2.4 GHz channel is calmest here|robot channels" \
    "🔎 Find the boards (no OLED needed, spots a fallback hotspot)|robot find" \
    "🔔 Identify: this robot beeps and chases its LEDs|robot \"\$BOARD\" identify" \
    "📜 Live log of the board (no API key needed), Ctrl+C to stop|robot \"\$BOARD\" watch logs"
}

do_control() {
  ask_board
  sub_menu "🎛️  Control the robot (no browser) · $BOARD" \
    "📋 Status: every value, group by group|robot \"\$BOARD\" status" \
    "🎛️  Settings menu: pick a group, a control, a value|robot \"\$BOARD\" menu" \
    "🎮 Drive with the keyboard (arrows / WASD)|robot \"\$BOARD\" drive" \
    "🤖 Demo mode|do_demo" \
    "📸 Take a photo|robot \"\$BOARD\" snap" \
    "🐢 A Turtle program from a file (turtle/*.txt)|ls turtle/*.txt 2>/dev/null; read -r -p '  File [turtle/star.txt]: ' f; robot \"\$BOARD\" turtle \"\${f:-turtle/star.txt}\"" \
    "👀 Live changes, Ctrl+C to stop|robot \"\$BOARD\" watch" \
    "💾 Save this board's settings to a file|read -r -p '  File name [settings.json]: ' f; robot \"\$BOARD\" save \"\${f:-settings.json}\"" \
    "📥 Load settings from a file (same settings on every robot of a class)|read -r -p '  File name [settings.json]: ' f; robot \"\$BOARD\" load \"\${f:-settings.json}\"" \
    "⌨️  Type a command (e.g. set \"Demo mode\" moth, press \"Test: buzzer beep\")|read -r -p '  robot.py $BOARD ' line; eval \"robot \\\"\\\$BOARD\\\" \$line\""
}

# ---------------------------------------------------------------- A whole class of robots
do_ota_all() {   # update every robot on the network, one after the other
  title "🏫 Update every robot over Wi-Fi"
  need_esphome || return 1
  ensure_compiled || return 1
  info "Looking for the robots (about 10 s)..."
  local lines l ip n=0 bad_n=0
  mapfile -t lines < <(robot boards 2>/dev/null | grep -E '^[0-9]+\.')
  if [ ${#lines[@]} -eq 0 ]; then bad "No robot found (./launch.sh find says why)"; return 1; fi
  for l in "${lines[@]}"; do ok "${l//$'\t'/   }"; done
  ask_yes "Update these ${#lines[@]} robots now? (each restarts for a few seconds)" || return 0
  for l in "${lines[@]}"; do
    ip="${l%%$'\t'*}"
    title "📡 ${l#*$'\t'} ($ip)"
    if esp_run upload "$YAML" --device "$ip"; then n=$((n + 1)); else bad_n=$((bad_n + 1)); fi
  done
  if [ $bad_n -eq 0 ]; then ok "All $n robots updated 🎉"; else warn "$n updated, $bad_n failed: run it again for those"; fi
}

do_class() {
  sub_menu "🏫 A whole class of robots" \
    "🔎 Find every robot (no OLED needed)|robot find" \
    "🔔 Roll call: each robot beeps in turn, label them|robot rollcall" \
    "📥 The same settings on every robot (a file saved from one)|read -r -p '  File name [class.json]: ' f; robot load-all \"\${f:-class.json}\"" \
    "📡 Update every robot over Wi-Fi|do_ota_all" \
    "🎵 Every robot sings the same tune|robot sing ode" \
    "🎼 Round (Frère Jacques): each robot starts a little later|robot orchestra jacques" \
    "🌊 Rainbow light wave from robot to robot|robot wave 3" \
    "🚂 Conga line: drive the first robot, the others copy it|robot conga" \
    "🐢 A Turtle program from a file, on one robot|ask_board; ls turtle/*.txt 2>/dev/null; read -r -p '  File [turtle/star.txt]: ' f; robot \"\$BOARD\" turtle \"\${f:-turtle/star.txt}\""
}

# ---------------------------------------------------------------- Menu
banner() {
  local text="ESP32-CAM PLUGIN" cols=("$RED" "$YELLOW" "$GREEN" "$CYAN" "$BLUE" "$MAGENTA") i out=""
  for (( i = 0; i < ${#text}; i++ )); do
    out+="${cols[i % 6]}${text:i:1}"
  done
  printf '\n  🔧  %s%s%s  🔧\n' "$BOLD" "$out" "$OFF"
  printf '%s  ESPHome %s · PlatformIO · plugin board v5%s\n' "$DIM" "$ESPHOME_VERSION" "$OFF"
}

menu() {
  while true; do
    banner
    printf '\n'
    printf '  %s 1%s  🔍 Check install\n'      "$CYAN$BOLD"    "$OFF"
    printf '  %s 2%s  📦 Install\n'            "$GREEN$BOLD"   "$OFF"
    printf '  %s 3%s  📶 Set Wi-Fi\n'          "$YELLOW$BOLD"  "$OFF"
    printf '  %s 4%s  🧪 Check config\n'       "$BLUE$BOLD"    "$OFF"
    printf '  %s 5%s  🛠️  Compile\n'           "$MAGENTA$BOLD" "$OFF"
    printf '  %s 6%s  🔌 Flash over USB\n'     "$RED$BOLD"     "$OFF"
    printf '  %s 7%s  📡 Update over Wi-Fi\n'  "$CYAN$BOLD"    "$OFF"
    printf '  %s 8%s  📜 Watch logs\n'         "$GREEN$BOLD"   "$OFF"
    printf '  %s 9%s  🌐 Open board page\n'    "$YELLOW$BOLD"  "$OFF"
    printf '  %s10%s  🧰 Test the board\n'     "$BLUE$BOLD"    "$OFF"
    printf '  %s11%s  🧹 Clean\n'              "$MAGENTA$BOLD" "$OFF"
    printf '  %s12%s  🚀 All (install > compile > flash > logs)\n' "$RED$BOLD" "$OFF"
    printf '  %s13%s  🏭 Production test\n'    "$GREEN$BOLD"   "$OFF"
    printf '  %s14%s  🎮 Demo mode\n'          "$YELLOW$BOLD"  "$OFF"
    printf '  %s15%s  🔋 Battery test (max power until power off)\n' "$GREEN$BOLD" "$OFF"
    printf '  %s16%s  🔎 Find boards on the network\n' "$CYAN$BOLD" "$OFF"
    printf '  %s17%s  📶 Wi-Fi doctor  %s(signal, losses, channels, restarts)%s\n' "$YELLOW$BOLD" "$OFF" "$DIM" "$OFF"
    printf '  %s18%s  🎛️  Control the robot  %s(settings, drive, photo, no browser)%s\n' "$MAGENTA$BOLD" "$OFF" "$DIM" "$OFF"
    printf '  %s19%s  🏫 A whole class  %s(roll call, same settings, update every robot)%s\n' "$GREEN$BOLD" "$OFF" "$DIM" "$OFF"
    printf '  %s 0%s  👋 Quit\n\n'             "$WHITE$BOLD"   "$OFF"
    local c
    read -r -p "${BOLD}  Pick a number: ${OFF}" c
    case "$c" in
      1) do_check ;;   2) do_install ;; 3) do_wifi ;;  4) do_config ;;
      5) do_compile ;; 6) do_usb ;;     7) do_ota ;;   8) do_logs ;;
      9) do_open ;;   10) do_test ;;   11) do_clean ;; 12) do_all ;;
      13) do_prodtest ;; 14) do_demo ;; 15) do_battery ;; 16) do_find ;;
      17) do_doctor; continue ;; 18) do_control; continue ;; 19) do_class; continue ;;
      0|q|Q) printf '\n  👋 Bye! Have fun with your board!\n\n'; exit 0 ;;
      *) bad "Pick a number from the list" ;;
    esac
    pause
  done
}

case "${1:-}" in
  "")      menu ;;
  check)   do_check ;;
  install) do_install ;;
  wifi)    do_wifi ;;
  config)  do_config ;;
  compile) do_compile ;;
  usb|flash) do_usb ;;
  ota)     do_ota ;;
  logs)    do_logs ;;
  open|web) do_open ;;
  test)    do_test ;;
  clean)   do_clean ;;
  all)     do_all ;;
  prodtest) do_prodtest ;;
  demo)    do_demo ;;
  battery) do_battery ;;
  pctest)  run tests/run.sh ;;
  boards)  do_boards ;;
  find)    do_find ;;
  doctor)  do_doctor ;;
  control) do_control ;;
  class)   do_class ;;
  ota-all) do_ota_all ;;
  robot)   shift; robot "$@" ;;
  help|-h|--help) do_help ;;
  *) bad "Unknown step: $1"; do_help; exit 1 ;;
esac
