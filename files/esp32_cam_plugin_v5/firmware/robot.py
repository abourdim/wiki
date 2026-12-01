#!/usr/bin/env python3
"""robot.py - talk to an ESP32-CAM plugin board from a terminal: no browser needed.

    python3 robot.py find                      find the boards (no OLED needed)
    python3 robot.py boards                    the boards found, one "ip name" per line
    python3 robot.py rollcall                  each robot beeps in turn: label them
    python3 robot.py load-all <file.json>      the same settings on every robot found
    python3 robot.py sing [tune]               every robot plays the same tune at once
    python3 robot.py orchestra [song]          a round: each robot starts a little later
    python3 robot.py wave [rounds]             a rainbow light wave from robot to robot
    python3 robot.py conga [leader] [seconds]  conga line: drive the leader, the others copy it later
    python3 robot.py <board> turtle <file> [run]   a Turtle program from a text file
    python3 robot.py <board> identify          beep + LED chase: which robot is this one?
    python3 robot.py <board> status            every value, group by group
    python3 robot.py <board> menu              pick a group, a control, a value
    python3 robot.py <board> list [word]       the controls (and what they accept)
    python3 robot.py <board> get <name>
    python3 robot.py <board> set <name> <value>    e.g. set "Demo mode" moth
    python3 robot.py <board> press <name>          e.g. press "Test: buzzer beep"
    python3 robot.py <board> drive             drive with the keyboard
    python3 robot.py <board> snap [file.jpg]   take a photo
    python3 robot.py <board> watch [logs]      live changes (and the board's log)
    python3 robot.py <board> save <file.json>  save the settings ...
    python3 robot.py <board> load <file.json>  ... and put them on a board (a whole class)
    python3 robot.py <board> wifi [check|watch|video|channels]   Wi-Fi doctor

<board> = IP address, or the name esp32-cam-plugin-xxxxxx(.local), or "last"
(the board used last time, in .last_board). Only the Python standard library is
used; launch.sh runs it with ESPHome's Python. It talks to the board's web page
REST API (the same requests the web page makes), so the firmware needs nothing new.
"""
import concurrent.futures as cf
import json
import os
import platform
import re
import socket
import statistics
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
LAST_BOARD = os.path.join(HERE, ".last_board")
NAME_PREFIX = "esp32-cam-plugin"
WINDOWS = platform.system() == "Windows"

# ---------------------------------------------------------------- Look
TTY = sys.stdout.isatty() and (not WINDOWS or os.environ.get("WT_SESSION") or os.environ.get("TERM"))
def c(code, s):
    return f"\033[{code}m{s}\033[0m" if TTY else s
def ok(s):   print(c("32;1", "  ✅ " + s))
def bad(s):  print(c("31;1", "  ❌ " + s))
def warn(s): print(c("33;1", "  ⚠️  " + s))
def info(s): print(c("36", "  👉 " + s))
def dim(s):  return c("2", s)
def title(s): print("\n" + c("35;1", f"━━━ {s} ━━━") + "\n")

class Fail(Exception):
    pass

# ---------------------------------------------------------------- HTTP
def http(board, path, method="GET", timeout=4, port=80):
    url = f"http://{board}{'' if port == 80 else ':' + str(port)}{path}"
    req = urllib.request.Request(url, data=b"" if method == "POST" else None, method=method)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()

def q(s):
    return urllib.parse.quote(str(s), safe="")

def get_state(board, ent):
    return json.loads(http(board, f"/{ent['domain']}/{q(ent['name'])}"))

def post(board, path):
    try:
        http(board, path, "POST")
    except urllib.error.HTTPError as e:
        raise Fail(f"the board said {e.code} to {urllib.parse.unquote(path)}")
    except OSError as e:
        raise Fail(f"no answer from {board} ({e})")

# ---------------------------------------------------------------- The board's controls
def read_events(board, wait=10.0, quiet=2.5):
    """Everything the board describes when a page connects: groups, then every
    control with its state, options and limits (the web page's /events stream)."""
    ents, groups, about = {}, {}, {}
    try:                                    # the OLED animations pause: the list comes ~3x faster
        http(board, "/button/Page%20opened/press", "POST", timeout=2)
    except OSError:
        pass                                # older firmware: no such button
    try:
        r = urllib.request.urlopen(f"http://{board}/events", timeout=wait)
    except OSError as e:
        raise Fail(f"no answer from {board} ({e})")
    sock = getattr(getattr(getattr(r, "fp", None), "raw", None), "_sock", None)
    t0, last, kind = time.time(), time.time(), ""
    try:
        while time.time() - t0 < wait:
            if sock:
                sock.settimeout(max(0.2, quiet))
            try:
                line = r.readline()
            except (socket.timeout, TimeoutError):
                if ents:
                    break
                continue
            if not line:
                break
            line = line.decode("utf-8", "replace").rstrip("\r\n")
            if line.startswith("event:"):
                kind = line[6:].strip()
            elif line.startswith("data:"):
                try:
                    d = json.loads(line[5:])
                except ValueError:
                    continue
                if kind == "state" and "domain" in d:
                    ents[d["name"]] = d
                    last = time.time()
                elif kind == "sorting_group":
                    groups[d["name"]] = d.get("sorting_weight", 999)
                elif kind == "ping":
                    about = d
            if ents and time.time() - last > quiet:
                break
    finally:
        r.close()
    if not ents:
        raise Fail(f"{board} answered but sent no controls (is it this project's firmware?)")
    return ents, groups, about

def norm(s):
    s = re.sub(r"[^\w ]+", " ", str(s).casefold())       # drop emoji and punctuation
    return re.sub(r"\s+", " ", s).strip()

def pick(items, query, what="control"):
    """Find one name: exact, then without emoji/case, then its start, then a part of it."""
    items, nq = list(items), norm(query)
    for test in (lambda n: n == query, lambda n: norm(n) == nq,
                 lambda n: norm(n).startswith(nq), lambda n: nq in norm(n)):
        found = [n for n in items if test(n)]
        if len(found) == 1:
            return found[0]
        if len(found) > 1:
            raise Fail(f"'{query}' could be: " + ", ".join(found[:12]) + (" ..." if len(found) > 12 else ""))
    raise Fail(f"no {what} called '{query}'")

def find_ent(board, ents, name):
    """The control called name; if it is missing, read the list again, slower
    (the board sends it with pauses while the camera is busy)."""
    try:
        return ents[pick(ents, name)]
    except Fail:
        more, _, _ = read_events(board, wait=15.0, quiet=5.0)
        ents.update(more)
        return ents[pick(ents, name)]

def accepts(e):
    d = e["domain"]
    if d == "select":
        return " | ".join(e.get("option", []))
    if d == "number":
        return f"{e.get('min_value')} .. {e.get('max_value')} (step {e.get('step')}){' ' + e['uom'] if e.get('uom') else ''}"
    if d == "switch":
        return "on | off | toggle"
    if d == "light":
        return "on | off | toggle" + (" | 0-100 % | #rrggbb" if e.get("color_mode") not in (None, "onoff") else "")
    if d == "text":
        return f"text, up to {e.get('max_length', 255)} characters"
    if d == "button":
        return "press"
    return "read only"

def shown(e):
    s = e.get("state", e.get("value", ""))
    if isinstance(s, bool):
        s = "ON" if s else "OFF"
    return str(s)

MOVES = re.compile(r"motor|production test|forward|^back$|^left$|^right$|dance|max power|demo mode|turtle: run", re.I)

def set_value(board, e, value):
    d, n = e["domain"], q(e["name"])
    v = str(value).strip()
    if d == "select":
        opt = pick(e.get("option", []), v, "option")
        post(board, f"/select/{n}/set?option={q(opt)}")
        return opt
    if d == "number":
        try:
            x = float(v.rstrip("%"))
        except ValueError:
            raise Fail(f"{e['name']} needs a number: {accepts(e)}")
        lo, hi = float(e.get("min_value", "-inf")), float(e.get("max_value", "inf"))
        if not lo <= x <= hi:
            raise Fail(f"{e['name']}: {x:g} is outside {accepts(e)}")
        post(board, f"/number/{n}/set?value={x:g}")
        return f"{x:g}"
    if d in ("switch", "light"):
        low = v.casefold()
        act = {"on": "turn_on", "1": "turn_on", "true": "turn_on", "off": "turn_off", "0": "turn_off",
               "false": "turn_off", "toggle": "toggle"}.get(low)
        extra = ""
        if act is None and d == "light":
            m = re.fullmatch(r"#?([0-9a-f]{6})", low)
            if m:
                h = m.group(1)
                act, extra = "turn_on", f"?r={int(h[0:2], 16)}&g={int(h[2:4], 16)}&b={int(h[4:6], 16)}"
            elif re.fullmatch(r"\d{1,3}%?", low) and int(low.rstrip("%")) <= 100:
                act, extra = "turn_on", f"?brightness={round(int(low.rstrip('%')) * 2.55)}"
        if act is None:
            raise Fail(f"{e['name']}: {accepts(e)}")
        post(board, f"/{d}/{n}/{act}{extra}")
        return act.replace("turn_", "")
    if d == "text":
        if len(v) > int(e.get("max_length", 255)):
            raise Fail(f"{e['name']}: too long ({accepts(e)})")
        post(board, f"/text/{n}/set?value={q(v)}")
        return v
    if d == "button":
        post(board, f"/button/{n}/press")
        return "pressed"
    raise Fail(f"{e['name']} is read only")

def by_group(ents, groups):
    out = {}
    for e in ents.values():
        out.setdefault(e.get("sorting_group") or "Other", []).append(e)
    order = sorted(out, key=lambda g: (groups.get(g, 999), g))
    return [(g, sorted(out[g], key=lambda e: e.get("sorting_weight", 0))) for g in order]

# ---------------------------------------------------------------- Board address
def resolve(board):
    if board in ("last", "", None):
        try:
            board = open(LAST_BOARD).read().strip()
        except OSError:
            raise Fail("no board used yet: give its address, or run: robot.py find")
    if not re.search(r"[.:]", board):
        board += ".local"
    return board

def remember(board):
    try:
        with open(LAST_BOARD, "w") as f:
            f.write(board + "\n")
    except OSError:
        pass

# ---------------------------------------------------------------- find
def my_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("192.0.2.1", 9))          # no packet is sent; it only picks the interface
        return s.getsockname()[0]
    except OSError:
        return None
    finally:
        s.close()

def find_mdns(seconds=3):
    try:
        from zeroconf import ServiceBrowser, Zeroconf
    except ImportError:
        return {}
    kind, names, found = "_esphomelib._tcp.local.", set(), {}
    class L:
        def add_service(self, zc, t, name): names.add(name)
        update_service = add_service
        def remove_service(self, *a): pass
    zc = Zeroconf()
    try:
        ServiceBrowser(zc, kind, L())
        time.sleep(seconds)
        for name in sorted(names):
            short = name.split(".")[0]
            if not short.startswith(NAME_PREFIX):
                continue
            for _ in range(3):
                inf = zc.get_service_info(kind, name, 2000)
                if inf and inf.parsed_addresses():
                    found[inf.parsed_addresses()[0]] = short
                    break
    finally:
        zc.close()
    return found

def board_title(ip, timeout=2.5):
    """The name the board gives its web page ("ESP32-CAM plugin 86384c"), or None."""
    try:
        r = urllib.request.urlopen(f"http://{ip}/events", timeout=timeout)
        try:
            for _ in range(12):
                line = r.readline().decode("utf-8", "replace")
                if line.startswith("data:") and '"title"' in line:
                    return json.loads(line[5:]).get("title")
        finally:
            r.close()
    except (OSError, ValueError):
        return None
    return None

def scan_subnet(ip):
    base = ip.rsplit(".", 1)[0]
    def probe(h):
        a = f"{base}.{h}"
        try:
            with socket.create_connection((a, 80), timeout=0.6):
                pass
        except OSError:
            return None
        t = board_title(a)
        return (a, t) if t and "plugin" in t.lower() else None
    with cf.ThreadPoolExecutor(64) as ex:
        return {a: t for a, t in filter(None, ex.map(probe, range(1, 255)))}

def neighbours():
    """IP -> MAC from the computer's address table (filled by the scan)."""
    try:
        out = subprocess.run(["arp", "-a"] if WINDOWS else (["ip", "neigh"] if shutil_which("ip") else ["arp", "-an"]),
                             capture_output=True, text=True, timeout=5).stdout
    except (OSError, subprocess.SubprocessError):
        return {}
    res = {}
    for line in out.splitlines():
        ipm = re.search(r"(\d+\.\d+\.\d+\.\d+)", line)
        mac = re.search(r"([0-9a-fA-F]{1,2}[:-]){5}[0-9a-fA-F]{1,2}", line)
        if ipm and mac:
            res[ipm.group(1)] = ":".join(p.zfill(2) for p in re.split("[:-]", mac.group(0))).lower()
    return res

def shutil_which(cmd):
    from shutil import which
    return which(cmd)

def wifi_scan():
    """Nearby Wi-Fi networks: list of (ssid, channel, signal %). Linux (nmcli) and Windows (netsh)."""
    nets = []
    try:
        if shutil_which("nmcli"):
            out = subprocess.run(["nmcli", "-t", "-f", "SSID,CHAN,SIGNAL", "dev", "wifi", "list"],
                                 capture_output=True, text=True, timeout=15).stdout
            for line in out.splitlines():
                parts = re.split(r"(?<!\\):", line)
                if len(parts) >= 3 and parts[1].isdigit():
                    nets.append((parts[0].replace("\\:", ":"), int(parts[1]), int(parts[2] or 0)))
        elif WINDOWS:
            out = subprocess.run(["netsh", "wlan", "show", "networks", "mode=bssid"],
                                 capture_output=True, text=True, timeout=15).stdout
            ssid = None
            sig = 0
            for line in out.splitlines():
                m = re.match(r"\s*SSID \d+ : (.*)", line)
                if m: ssid = m.group(1).strip()
                m = re.match(r"\s*Signal\s*: (\d+)%", line)
                if m: sig = int(m.group(1))
                m = re.match(r"\s*Channel\s*: (\d+)", line)
                if m and ssid is not None: nets.append((ssid, int(m.group(1)), sig))
    except (OSError, subprocess.SubprocessError):
        pass
    return nets

def ap_password():
    try:
        for line in open(os.path.join(HERE, "secrets.yaml"), encoding="utf-8"):
            m = re.match(r'\s*ap_password:\s*"?([^"\n]*)"?', line)
            if m:
                return m.group(1)
    except OSError:
        pass
    return None

def all_boards(quiet=False):
    """Every board on this network: ip -> name (mDNS, then a scan for the board's page)."""
    found = {ip: name for ip, name in find_mdns().items()}
    me = my_ip()
    if me:
        for ip, t in scan_subnet(me).items():
            suffix = t.split()[-1].lower() if t else ""
            found.setdefault(ip, f"{NAME_PREFIX}-{suffix}" if re.fullmatch(r"[0-9a-f]{6}", suffix) else t)
    if not found and not quiet:
        bad("No board found (robot.py find says why)")
    return dict(sorted(found.items(), key=lambda kv: tuple(int(p) for p in kv[0].split("."))))

def cmd_boards():
    for ip, name in all_boards(quiet=True).items():
        print(f"{ip}\t{name}")
    return 0

def cmd_rollcall():
    title("🔔 Roll call: each robot beeps in turn")
    boards = all_boards()
    for i, (ip, name) in enumerate(boards.items(), 1):
        try:
            cmd_identify(ip)
            print(c("1", f"     #{i}  {name}  {ip}") + dim("   <- this one is beeping: stick a label on it"))
        except Fail as e:
            bad(f"{ip}: {e}")
        if i < len(boards):
            time.sleep(4)
    return 0 if boards else 1

def cmd_load_all(path):
    title(f"📥 {os.path.basename(path)} on every robot")
    boards = all_boards()
    bad_n = 0
    for ip, name in boards.items():
        print(c("1", f"\n  {name}  {ip}"))
        try:
            bad_n += cmd_load(ip, path) != 0
        except Fail as e:
            bad(str(e)); bad_n += 1
    print()
    (ok if not bad_n else warn)(f"{len(boards) - bad_n} of {len(boards)} robots done")
    return 0 if boards and not bad_n else 1

def read_turtle(path):
    """A Turtle program from a text file: one or more commands per line, # = a comment."""
    lines = []
    for line in open(path, encoding="utf-8"):
        line = line.split("#", 1)[0].strip()
        if line:
            lines.append(line)
    prog = " ".join(lines)
    if not prog:
        raise Fail(f"{path}: no commands (lines after # are comments)")
    if len(prog) > 255:
        raise Fail(f"{path}: {len(prog)} characters, the robot takes 255 at most (use REPEAT)")
    return prog

def cmd_turtle(board, path, run=False, yes=False):
    prog = read_turtle(path)
    post(board, f"/text/{q('Turtle program')}/set?value={q(prog)}")
    ok(f"Turtle program: {prog}")
    if not run:
        info("On the robot: press 'Turtle: run' (or: robot.py last turtle FILE run)")
        return 0
    if not yes and not confirm("The wheels will turn. Robot on the floor?"):
        return 1
    post(board, f"/button/{q('Turtle: run')}/press")
    t0, last = time.time(), ""
    while time.time() - t0 < 300:
        time.sleep(0.5)
        try:
            st = json.loads(http(board, f"/text_sensor/{q('Turtle status')}", timeout=3)).get("state", "")
        except (OSError, ValueError):
            continue
        if st != last:
            print(f"   {st}")
            last = st
        if st.startswith(("Done", "Error", "Stopped")):
            return 0 if st.startswith("Done") else 1
    return 1

# Tunes for the class (RTTTL: name:d=default length,o=octave,b=beats per minute:notes)
SONGS = {
    # "Frère Jacques": a round, the next voice starts 2 bars (8 beats) later
    "jacques": ("jacques:d=4,o=5,b=120:c,d,e,c,c,d,e,c,e,f,2g,e,f,2g,8g,8a,8g,8f,e,c,8g,8a,8g,8f,e,c,c,g4,2c,c,g4,2c", 8),
    "ode": ("ode:d=4,o=5,b=120:e,e,f,g,g,f,e,d,c,c,d,e,e.,8d,2d,e,e,f,g,g,f,e,d,c,c,d,e,d.,8c,2c", 16),
    "scale": ("scale:d=8,o=5,b=160:c,d,e,f,g,a,b,c6,4p,c6,b,a,g,f,e,d,4c", 4),
}

def play(ip, tune):
    post(ip, f"/text/Tune/set?value={q(tune)}")

def cmd_sing(tune=None):
    title("🎵 Every robot sings")
    tune = SONGS.get(tune or "ode", (tune, 0))[0]
    boards = list(all_boards())
    threads = [threading.Thread(target=play, args=(ip, tune)) for ip in boards]
    for t in threads: t.start()
    for t in threads: t.join(5)
    ok(f"{len(boards)} robots: {tune.split(':')[0]}")
    return 0 if boards else 1

def cmd_orchestra(song="jacques"):
    if song not in SONGS:
        raise Fail("songs: " + ", ".join(SONGS))
    tune, beats = SONGS[song]
    bpm = int(re.search(r"b=(\d+)", tune).group(1))
    gap = beats * 60 / bpm                                   # seconds between voices
    title(f"🎼 Round: {song}, a new voice every {gap:.0f} s")
    boards = all_boards()
    for i, (ip, name) in enumerate(boards.items()):
        if i: time.sleep(gap)
        try:
            play(ip, tune)
            ok(f"voice {i + 1}: {name}")
        except Fail as e:
            bad(f"{ip}: {e}")
    return 0 if boards else 1

def cmd_wave(rounds=3):
    title("🌊 Light wave")
    boards = list(all_boards())
    if not boards:
        return 1
    hues = [(255, 0, 0), (255, 140, 0), (255, 255, 0), (0, 255, 0), (0, 160, 255), (140, 0, 255)]
    rgb = q("RGB LEDs")
    for r in range(int(rounds)):
        for i, ip in enumerate(boards):
            c = hues[(i + r) % len(hues)]
            try:
                post(ip, f"/light/{rgb}/turn_on?r={c[0]}&g={c[1]}&b={c[2]}&brightness=255")
                time.sleep(0.35)
                post(ip, f"/light/{rgb}/turn_off")
            except Fail as e:
                bad(f"{ip}: {e}")
    ok(f"{rounds} waves over {len(boards)} robots")
    return 0

def cmd_conga(leader=None, delay=1.5):
    """Drive the leader (its web page's Drive tab, or robot.py <leader> drive): each
    other robot does the same moves, robot 2 after `delay` s, robot 3 after 2 x delay..."""
    delay = float(delay)
    boards = all_boards()
    if leader:
        leader = resolve(leader)
    elif boards:
        leader = next(iter(boards))
    if not leader:
        return 1
    followers = [ip for ip in boards if ip != leader]
    title(f"🚂 Conga line: {len(followers)} robot{'s' if len(followers) != 1 else ''} follow {leader}, {delay:g} s apart")
    if not followers:
        warn("Only one robot found: the conga needs two or more.")
        return 1
    if not confirm("The followers' wheels will turn: robots on the floor, in a line, facing the same way?"):
        return 1
    for i, ip in enumerate(followers):
        info(f"wagon {i + 2}: {ip} ({boards.get(ip, '')}), {(i + 1) * delay:g} s late")
    info(f"Drive the leader with its web page (http://{leader} 🚗 Drive tab) or: robot.py {leader} drive")
    info("Ctrl+C = stop everybody")
    hist = [(time.time(), 0.0, 0.0)]                     # (when, x, y) of the leader
    lock, stop = threading.Lock(), threading.Event()

    def follower(ip, late):
        sent, sent_t = (0.0, 0.0), 0.0
        while not stop.is_set():
            now = time.time()
            with lock:
                xy = (0.0, 0.0)
                for t, x, y in hist:
                    if t <= now - late:
                        xy = (x, y)
                    else:
                        break
            if xy != sent or (xy != (0.0, 0.0) and now - sent_t > 0.3):   # keep the drive watchdog fed
                try:
                    post(ip, f"/number/{q('Drive X')}/set?value={xy[0]:g}")
                    post(ip, f"/number/{q('Drive Y')}/set?value={xy[1]:g}")
                    sent, sent_t = xy, now
                except Fail as e:
                    bad(f"{ip}: {e}")
                    time.sleep(1)
            time.sleep(0.08)

    threads = [threading.Thread(target=follower, args=(ip, (i + 1) * delay), daemon=True)
               for i, ip in enumerate(followers)]
    for t in threads:
        t.start()
    r = urllib.request.urlopen(f"http://{leader}/events", timeout=10)
    sock = getattr(getattr(getattr(r, "fp", None), "raw", None), "_sock", None)
    if sock:
        sock.settimeout(120)
    names, kind, cur = {}, "", {"Drive X": 0.0, "Drive Y": 0.0}
    try:
        while True:
            line = r.readline()
            if not line:
                bad("The leader closed the connection (restart?)")
                break
            line = line.decode("utf-8", "replace").rstrip("\r\n")
            if line.startswith("event:"):
                kind = line[6:].strip()
            elif line.startswith("data:") and kind == "state":
                try:
                    d = json.loads(line[5:])
                except ValueError:
                    continue
                key = d.get("id") or d.get("name")
                if d.get("name"):
                    names[key] = d["name"]
                n = names.get(key)
                if n in cur and isinstance(d.get("value"), (int, float)):
                    cur[n] = float(d["value"])
                    with lock:
                        now = time.time()
                        hist.append((now, cur["Drive X"], cur["Drive Y"]))
                        while len(hist) > 2 and hist[1][0] < now - delay * (len(followers) + 2):
                            hist.pop(0)                 # older than the last wagon needs
    except KeyboardInterrupt:
        print()
    finally:
        stop.set()
        r.close()
        for ip in followers:
            try:
                post(ip, "/button/Stop/press")
            except Fail:
                pass
        ok("Everybody stopped.")
    return 0

def cmd_find():
    title("🔎 Find the boards (no OLED needed)")
    me = my_ip()
    found = {}                     # ip -> {"name":..., "how": set()}
    def add(ip, name, how):
        d = found.setdefault(ip, {"name": None, "how": set()})
        d["name"] = d["name"] or name
        d["how"].add(how)
    info("1/4 Asking the names on the network (mDNS, 3 s)...")
    for ip, name in find_mdns().items():
        add(ip, name, "mDNS")
    if me:
        info(f"2/4 Looking at every address of {me.rsplit('.', 1)[0]}.x for a board's web page (~5 s)...")
        for ip, t in scan_subnet(me).items():
            suffix = t.split()[-1].lower() if t else ""
            add(ip, f"{NAME_PREFIX}-{suffix}" if re.fullmatch(r"[0-9a-f]{6}", suffix) else t, "web page")
    else:
        warn("This computer has no network address: is it on Wi-Fi?")
    info("3/4 Matching MAC addresses (the name ends with the MAC's last 6 digits)...")
    macs = neighbours()
    for ip, d in found.items():
        mac = macs.get(ip, "").replace(":", "")
        if mac and d["name"] and d["name"].endswith(mac[-6:]):
            d["how"].add("MAC")
    info("4/4 Looking for a board's fallback hotspot (it makes one when it can't join the Wi-Fi)...")
    hotspots = [n for n in wifi_scan() if "fallback" in n[0].lower() and "plugin" in n[0].lower()]
    print()
    if found:
        for ip, d in sorted(found.items(), key=lambda kv: tuple(int(p) for p in kv[0].split("."))):
            name = d["name"] or "?"
            mac = macs.get(ip, "")
            ok(f"{name:28} {ip:15} {dim(mac)}  {dim('found by ' + ', '.join(sorted(d['how'])))}")
        if len(found) == 1:
            ip = next(iter(found))
            remember(ip)
            info(f"Saved as the board to use: {ip}  (launch.sh and 'robot.py last ...' use it)")
    if hotspots:
        pw = ap_password()
        for ssid, ch, sig in hotspots:
            warn(f"Hotspot '{ssid}' (channel {ch}, signal {sig} %): that board did NOT join your Wi-Fi.")
        info("Connect this computer (or a phone) to that hotspot" + (f", password {pw}" if pw else "") +
             ", then open http://192.168.4.1 to type the right Wi-Fi.")
        info("Or check the Wi-Fi name/password (launch.sh step 3) and flash again.")
    if not found and not hotspots:
        bad("No board found.")
        info("Is it on? Power LED lit? A blue status LED = still looking for the Wi-Fi.")
        info("Is this computer on the same Wi-Fi? (2.4 GHz for the board; guest networks hide devices)")
        info("Plugged in over USB? 'launch.sh logs' can't help (the serial port is the I2C bus),")
        info("but a USB flash (launch.sh step 6) prints the board's MAC: its name ends with the last 6 digits.")
        return 1
    return 0

# ---------------------------------------------------------------- status / list / get / set
def cmd_identify(board):
    """Beep and chase the LED bar, so you know which robot on the table has this address."""
    for name in ("Test: buzzer beep", "Test: all LEDs chase"):
        post(board, f"/button/{q(name)}/press")
    ok(f"{board} is beeping and chasing its LEDs")
    return 0

def cmd_status(board):
    ents, groups, about = read_events(board)
    title(f"🤖 {about.get('title', board)}  ·  {board}")
    for g, items in by_group(ents, groups):
        items = [e for e in items if e["domain"] != "button"]
        if not items:
            continue
        print(c("1", f"  {g}"))
        for e in items:
            print(f"     {e['name']:34} {c('36', shown(e))}")
    return 0

def cmd_list(board, word=None):
    ents, groups, _ = read_events(board)
    for g, items in by_group(ents, groups):
        items = [e for e in items if not word or norm(word) in norm(e["name"]) or norm(word) in norm(g)]
        if not items:
            continue
        print(c("1", f"\n  {g}"))
        for e in items:
            print(f"     {e['name']:34} {dim(e['domain']):18} {accepts(e)}")
    return 0

def cmd_get(board, name):
    ents, _, _ = read_events(board)
    e = find_ent(board, ents, name)
    print(f"{e['name']}: {shown(get_state(board, e))}")
    return 0

def cmd_set(board, name, value, yes=False):
    ents, _, _ = read_events(board)
    e = find_ent(board, ents, name)
    if MOVES.search(e["name"]) and str(value).casefold() not in ("off", "0") and not yes:
        if not confirm(f"{e['name']} can make the wheels turn. Go on?"):
            return 1
    done = set_value(board, e, value)
    ok(f"{e['name']}: {done}")
    return 0

def confirm(question):
    try:
        return input(c("34;1", f"  ❓ {question} [y/N] ")).strip().lower() in ("y", "yes", "o", "oui")
    except EOFError:
        return False

# ---------------------------------------------------------------- menu
def choose(prompt, n):
    while True:
        try:
            a = input(c("1", f"  {prompt} ")).strip()
        except EOFError:
            return None
        if a in ("", "0", "q"):
            return None
        if a.isdigit() and 1 <= int(a) <= n:
            return int(a) - 1
        bad(f"Pick 1..{n}, or Enter to go back")

def cmd_menu(board):
    while True:
        ents, groups, about = read_events(board)
        grouped = by_group(ents, groups)
        title(f"🎛️  {about.get('title', board)}")
        for i, (g, items) in enumerate(grouped, 1):
            print(f"  {c('36;1', f'{i:2}')}  {g} {dim(f'({len(items)})')}")
        gi = choose("Group number (Enter = quit):", len(grouped))
        if gi is None:
            return 0
        while True:
            g, items = grouped[gi]
            title(g)
            for i, e in enumerate(items, 1):
                val = "▶ press" if e["domain"] == "button" else shown(e)
                print(f"  {c('36;1', f'{i:2}')}  {e['name']:34} {c('36', val)}")
            ei = choose("Control number (Enter = back):", len(items))
            if ei is None:
                break
            e = items[ei]
            try:
                if e["domain"] == "select":
                    opts = e.get("option", [])
                    for i, o in enumerate(opts, 1):
                        print(f"     {c('36;1', f'{i:2}')}  {o}{'  ◀' if o == shown(e) else ''}")
                    oi = choose("Option number:", len(opts))
                    if oi is None:
                        continue
                    value = opts[oi]
                elif e["domain"] == "button":
                    value = "press"
                elif e["domain"] in ("sensor", "text_sensor", "binary_sensor"):
                    info(f"{e['name']} = {shown(get_state(board, e))} (read only)")
                    continue
                else:
                    value = input(c("1", f"  New value ({accepts(e)}): ")).strip()
                    if not value:
                        continue
                if MOVES.search(e["name"]) and value.casefold() not in ("off", "0") \
                        and not confirm(f"{e['name']} can make the wheels turn. Go on?"):
                    continue
                ok(f"{e['name']}: {set_value(board, e, value)}")
                time.sleep(0.3)
                ents2, _, _ = read_events(board)
                grouped = by_group(ents2, groups)
            except Fail as err:
                bad(str(err))

# ---------------------------------------------------------------- drive
class Keys:
    """One key at a time, without Enter. Arrow keys come back as 'up', 'down', 'left', 'right'."""
    def __enter__(self):
        if WINDOWS:
            import msvcrt
            self.m = msvcrt
        else:
            import termios, tty
            self.fd = sys.stdin.fileno()
            self.old = termios.tcgetattr(self.fd)
            tty.setcbreak(self.fd)
        return self
    def __exit__(self, *a):
        if not WINDOWS:
            import termios
            termios.tcsetattr(self.fd, termios.TCSADRAIN, self.old)
    def get(self, timeout):
        if WINDOWS:
            end = time.time() + timeout
            while time.time() < end:
                if self.m.kbhit():
                    ch = self.m.getwch()
                    if ch in ("\x00", "\xe0"):
                        return {"H": "up", "P": "down", "K": "left", "M": "right"}.get(self.m.getwch())
                    return ch
                time.sleep(0.01)
            return None
        import select
        r, _, _ = select.select([sys.stdin], [], [], timeout)
        if not r:
            return None
        ch = os.read(self.fd, 1).decode(errors="ignore")
        if ch == "\x1b":
            r, _, _ = select.select([sys.stdin], [], [], 0.02)
            if r:
                seq = os.read(self.fd, 2).decode(errors="ignore")
                return {"[A": "up", "[B": "down", "[D": "left", "[C": "right"}.get(seq, "esc")
            return "esc"
        return ch

def cmd_drive(board):
    title("🎮 Drive with the keyboard")
    print("   ↑ / w  forward      ↓ / s  back      ← / a  turn left      → / d  turn right")
    print("   q / e  forward-left / forward-right   + / -  power   space  stop   x or Esc  quit")
    print(dim("   Hold a key to move; let go and the robot stops (as on the Drive pad).\n"))
    if not confirm("The wheels will turn. Robot on the floor, nothing in the way?"):
        return 1
    try:
        http(board, "/number/Drive%20X", timeout=3)
    except OSError as e:
        raise Fail(f"no answer from {board} ({e})")
    state = {"x": 0, "y": 0, "run": True, "sent": None, "err": ""}
    power = 60
    def sender():                      # 6 times a second, like the pad (the board stops after 1 s of silence)
        while state["run"]:
            xy = (state["x"], state["y"])
            if xy != (0, 0) or xy != state["sent"]:
                try:
                    http(board, f"/number/Drive%20X/set?value={xy[0]}", "POST", timeout=1)
                    http(board, f"/number/Drive%20Y/set?value={xy[1]}", "POST", timeout=1)
                    state["sent"], state["err"] = xy, ""
                except OSError:
                    state["err"] = "no answer!"
            time.sleep(0.16)
    t = threading.Thread(target=sender, daemon=True)
    t.start()
    moves = {"up": (0, 1), "w": (0, 1), "down": (0, -1), "s": (0, -1), "left": (-1, 0), "a": (-1, 0),
             "right": (1, 0), "d": (1, 0), "q": (-0.5, 1), "e": (0.5, 1)}
    last_key = 0.0
    try:
        with Keys() as k:
            while True:
                ch = k.get(0.1)
                if ch in ("x", "X", "esc", "\x03"):
                    break
                if ch in moves:
                    mx, my = moves[ch]
                    state["x"], state["y"] = int(mx * power), int(my * power)
                    last_key = time.time()
                elif ch in ("+", "="):
                    power = min(100, power + 10)
                elif ch == "-":
                    power = max(20, power - 10)
                elif ch == " ":
                    state["x"] = state["y"] = 0
                    last_key = 0
                if (state["x"], state["y"]) != (0, 0) and time.time() - last_key > 0.6:
                    state["x"] = state["y"] = 0          # key let go: stop (key repeat comes every ~30 ms)
                sys.stdout.write(f"\r   power {power:3d} %   X {state['x']:4d}   Y {state['y']:4d}   "
                                 f"{c('31;1', state['err']):20}")
                sys.stdout.flush()
    finally:
        state["run"] = False
        t.join(1)
        try:
            http(board, "/button/Stop/press", "POST", timeout=2)
        except OSError:
            pass
        print("\n")
        ok("Stopped")
    return 0

# ---------------------------------------------------------------- snap / watch / save / load
def camera_running(board):
    """The camera's video (8080) and snapshot (8081) servers only listen while the camera works."""
    for port in (8080, 8081):
        try:
            with socket.create_connection((board.split(":")[0], port), timeout=2):
                return True
        except OSError:
            pass
    return False

CAMERA_HELP = ("The camera is not running (it sometimes fails at power-on). Try: "
               "robot.py last press \"Camera: retry init\"  -  if it still fails, check the camera ribbon.")

def frame_from_stream(board, timeout=6):
    r = urllib.request.urlopen(f"http://{board}:8080/", timeout=timeout)
    buf, t0 = b"", time.time()
    try:
        while time.time() - t0 < timeout:
            b = r.read(4096)
            if not b:
                break
            buf += b
            a = buf.find(b"\xff\xd8")
            z = buf.find(b"\xff\xd9", a + 2) if a >= 0 else -1
            if z > 0:
                return buf[a:z + 2]
    finally:
        r.close()
    return None

def cmd_snap(board, path=None):
    path = path or time.strftime("photo_%Y%m%d_%H%M%S.jpg")
    if not camera_running(board):
        raise Fail(CAMERA_HELP)
    try:
        data = http(board, "/", port=8081, timeout=8)
    except OSError:
        try:
            data = frame_from_stream(board)     # snapshot server busy: take a frame of the video
        except OSError as e:
            raise Fail(f"no photo from {board} ({e}); the video allows one viewer: close the page's video")
    if not data or not data.startswith(b"\xff\xd8"):
        raise Fail("the board did not send a JPEG")
    with open(path, "wb") as f:
        f.write(data)
    ok(f"Photo saved: {os.path.abspath(path)} ({len(data) // 1024} kB)")
    return 0

def cmd_watch(board, logs=False):
    title("👀 Live changes" + (" and log" if logs else "") + "  (Ctrl+C to stop)")
    r = urllib.request.urlopen(f"http://{board}/events", timeout=10)
    sock = getattr(getattr(getattr(r, "fp", None), "raw", None), "_sock", None)
    if sock:
        sock.settimeout(60)
    seen, names, kind = {}, {}, ""
    try:
        while True:
            line = r.readline()
            if not line:
                bad("The board closed the connection (restart?)")
                return 1
            line = line.decode("utf-8", "replace").rstrip("\r\n")
            if line.startswith("event:"):
                kind = line[6:].strip()
            elif line.startswith("data:"):
                if kind == "log" and logs:
                    txt = re.sub(r"\x1b\[[0-9;]*m", "", line[5:].strip().strip('"'))
                    print(dim(time.strftime("%H:%M:%S ")) + txt)
                elif kind == "state":
                    try:
                        d = json.loads(line[5:])
                    except ValueError:
                        continue
                    key = d.get("id") or d.get("name")
                    if d.get("name"):
                        names[key] = d["name"]              # later updates carry only the id
                    val = shown(d)
                    if key in seen and seen[key] != val:     # a change (not the list sent at connect)
                        print(f"{dim(time.strftime('%H:%M:%S'))}  {names.get(key, key):34} {c('36', val)}")
                    seen[key] = val
    except KeyboardInterrupt:
        print()
        return 0
    finally:
        r.close()

SKIP_SAVE = {"Drive X", "Drive Y", "Demo mode", "Camera test pattern", "Wi-Fi weak"}

def cmd_save(board, path):
    ents, _, about = read_events(board)
    out = {}
    for n, e in ents.items():
        if n in SKIP_SAVE or e["domain"] not in ("select", "number", "switch", "text"):
            continue
        v = e.get("value")
        out[n] = ("on" if v else "off") if e["domain"] == "switch" else v
    with open(path, "w", encoding="utf-8") as f:
        json.dump({"board": about.get("title", board), "saved": time.strftime("%Y-%m-%d %H:%M"),
                   "settings": out}, f, ensure_ascii=False, indent=1)
    ok(f"{len(out)} settings saved in {os.path.abspath(path)}")
    return 0

def cmd_load(board, path):
    data = json.load(open(path, encoding="utf-8"))
    ents, _, about = read_events(board)
    n_ok = n_bad = 0
    for name, v in data.get("settings", data).items():
        if name not in ents:
            warn(f"{name}: not on this board (older firmware?)")
            n_bad += 1
            continue
        try:
            cur = ents[name].get("value")
            if isinstance(cur, bool):
                cur = "on" if cur else "off"
            if str(cur).casefold() == str(v).casefold() or shown(ents[name]).casefold() == str(v).casefold():
                continue
            set_value(board, ents[name], v)
            ok(f"{name}: {v}")
            n_ok += 1
        except Fail as err:
            bad(str(err))
            n_bad += 1
    info(f"{about.get('title', board)}: {n_ok} changed, {n_bad} problems")
    return 0 if n_bad == 0 else 1

# ---------------------------------------------------------------- Wi-Fi doctor
def ping(host, count=20):
    """(loss %, avg ms) with the system ping, or None."""
    if WINDOWS:
        args = ["ping", "-n", str(count), "-w", "1000", host]
    elif platform.system() == "Darwin":
        args = ["ping", "-c", str(count), "-i", "0.2", "-W", "1000", host]
    else:
        args = ["ping", "-c", str(count), "-i", "0.2", "-W", "1", host]
    try:
        out = subprocess.run(args, capture_output=True, text=True, timeout=count * 1.5 + 5).stdout
    except (OSError, subprocess.SubprocessError):
        return None
    loss = re.search(r"(\d+(?:\.\d+)?)% (?:packet )?loss", out)
    avg = re.search(r"= [\d.]+/([\d.]+)/", out) or re.search(r"(?:Average|Moyenne) = (\d+)ms", out)
    if not loss:
        return None
    return float(loss.group(1)), float(avg.group(1)) if avg else None

def probe(board, path="/sensor/Uptime", timeout=2.0):
    t = time.time()
    try:
        http(board, path, timeout=timeout)
        return (time.time() - t) * 1000
    except OSError:
        return None

def probes(board, n=10, gap=0.3):
    res = []
    for _ in range(n):
        res.append(probe(board))
        time.sleep(gap)
    good = [x for x in res if x is not None]
    return (100 * (n - len(good)) / n, statistics.median(good) if good else None, max(good) if good else None)

def sensor(board, name):
    try:
        return json.loads(http(board, f"/sensor/{q(name)}", timeout=3)).get("value")
    except (OSError, ValueError):
        return None

def text_sensor(board, name):
    try:
        return json.loads(http(board, f"/text_sensor/{q(name)}", timeout=3)).get("state")
    except (OSError, ValueError):
        return None

def rssi_verdict(r):
    if r is None:
        return "?", "33"
    bars = "▂▄▆█" if r >= -60 else "▂▄▆ " if r >= -67 else "▂▄  " if r >= -72 else "▂   "
    word = ("excellent" if r >= -60 else "good" if r >= -67 else "fair: video may lag" if r >= -72
            else "weak: expect lag and drops")
    return f"{bars} {r:.0f} dBm ({word})", "32" if r >= -67 else "33" if r >= -72 else "31"

def pc_wifi():
    try:
        if shutil_which("nmcli"):
            out = subprocess.run(["nmcli", "-t", "-f", "ACTIVE,SSID,CHAN,SIGNAL", "dev", "wifi"],
                                 capture_output=True, text=True, timeout=10).stdout
            for line in out.splitlines():
                p = re.split(r"(?<!\\):", line)
                if p[0] == "yes":
                    return p[1], int(p[2]), int(p[3])
        elif WINDOWS:
            out = subprocess.run(["netsh", "wlan", "show", "interfaces"], capture_output=True, text=True, timeout=10).stdout
            g = lambda k: (re.search(rf"^\s*{k}\s*: (.*)$", out, re.M) or [None, None])[1]
            if g("SSID"):
                return g("SSID").strip(), int(g("Channel") or 0), int((g("Signal") or "0").rstrip("%"))
    except (OSError, subprocess.SubprocessError, ValueError, IndexError):
        pass
    return None

def wifi_check(board):
    title(f"📶 Wi-Fi check · {board}")
    tips = []
    pc = pc_wifi()
    if pc:
        band = "2.4 GHz" if pc[1] <= 14 else "5 GHz"
        info(f"This computer: '{pc[0]}', channel {pc[1]} ({band}), signal {pc[2]} %")
    up = sensor(board, "Uptime")
    if up is None:
        bad(f"{board} does not answer.")
        info("Run 'robot.py find' (it also spots a board stuck on its fallback hotspot).")
        return 1
    r = sensor(board, "Wi-Fi RSSI")
    txt, col = rssi_verdict(r)
    print(c(col + ";1", f"  📡 Board signal: {txt}"))
    if r is not None and r < -67:
        tips.append("Bring the robot (or a repeater) nearer the router; keep the antenna side away from the motors, battery and metal.")
        tips.append("An ESP32-CAM with an external antenna (IPEX connector + moving its 0 Ω antenna resistor) gains about 6-10 dB.")
    p = ping(board)
    if p:
        loss, avg = p
        print(c("32;1" if loss == 0 else "33;1" if loss < 5 else "31;1",
                f"  🏓 Ping x20: {loss:.0f} % lost, {avg or 0:.0f} ms average"))
        if loss >= 5:
            tips.append("Packets get lost: try another router channel (wifi channels) or move the robot.")
    loss, med, mx = probes(board)
    print(c("32;1" if loss == 0 and (mx or 0) < 300 else "33;1",
            f"  🌐 Web requests x10: {loss:.0f} % failed, median {med or 0:.0f} ms, worst {mx or 0:.0f} ms"))
    if mx and mx > 300:
        tips.append("Slow answers: a big video (Video size, JPEG quality) eats the air time. Try 320x240 while driving.")
    print(f"  ⏱️  Uptime: {up / 60:.0f} min" if up >= 120 else c("33;1", f"  ⏱️  Uptime: {up:.0f} s: the board restarted recently"))
    last = text_sensor(board, "Last max-power run")
    if last and "restart" in last:
        warn(f"Last max-power run: {last}")
        tips.append("A restart during Max power is usually the battery voltage dipping (motors + Wi-Fi): charge it, check the wires.")
    if camera_running(board):
        ok("Camera: running (video :8080, photo :8081)")
    else:
        bad("Camera: not running")
        pt = text_sensor(board, "Production test result")
        if pt:
            info(f"Production test result: {pt}")
        tips.append(CAMERA_HELP)
    lr = text_sensor(board, "Last restart")
    if lr:
        (warn if lr.startswith(("brown", "crash", "watchdog")) else info)(f"Last restart: {lr}")
        if lr.startswith("brown"):
            tips.append("Brown-out: charge the battery, check its wires; add 220-470 uF on +5 V near the ESP32-CAM.")
        elif lr.startswith(("crash", "watchdog")):
            tips.append("The firmware crashed or hung: note what was running (demo, Lab mode, page) and report it.")
    for n in ("IP", "ESPHome version"):
        v = text_sensor(board, n)
        if v:
            info(f"{n}: {v}")
    if up < 120 and not any("restart" in t for t in tips):
        tips.append("Recent restart: if you did not switch it off, watch for more (wifi watch shows each restart).")
    print()
    for t in tips or ["Everything looks fine."]:
        info(t)
    return 0

def wifi_watch(board):
    title("📶 Wi-Fi watch: every 2 s  (Ctrl+C to stop; saved in a CSV file)")
    path = time.strftime("wifi_watch_%Y%m%d_%H%M.csv")
    f = open(path, "w")
    f.write("time,rssi_dbm,reply_ms,uptime_s,event\n")
    last_up, n, fails, resets = None, 0, 0, 0
    try:
        while True:
            ms = probe(board, timeout=2)
            r = sensor(board, "Wi-Fi RSSI") if ms is not None else None
            up = sensor(board, "Uptime") if ms is not None else None
            ev = ""
            if ms is None:
                ev, fails = "NO ANSWER", fails + 1
            elif last_up is not None and up is not None and up < last_up:
                ev, resets = "RESTARTED", resets + 1
            if up is not None:
                last_up = up
            n += 1
            txt, col = rssi_verdict(r) if r is not None else ("-", "31")
            line = f"{time.strftime('%H:%M:%S')}  {txt:42} {('%5.0f ms' % ms) if ms else '   --   '}  {ev}"
            print(c("31;1", line) if ev else c(col, line))
            f.write(f"{time.strftime('%H:%M:%S')},{r if r is not None else ''},{ms or ''},{up or ''},{ev}\n")
            f.flush()
            time.sleep(max(0.0, 2 - (ms or 0) / 1000))
    except KeyboardInterrupt:
        print()
        info(f"{n} checks, {fails} without answer, {resets} restart(s). Saved: {os.path.abspath(path)}")
    finally:
        f.close()
    return 0

def wifi_video(board):
    title("📶 Wi-Fi under load: idle vs video")
    if not camera_running(board):
        raise Fail(CAMERA_HELP)
    info("Idle: 15 web requests...")
    idle = probes(board, 15, 0.3)
    stats = {"bytes": 0, "frames": 0, "busy": False, "run": True}
    def pull():
        try:
            r = urllib.request.urlopen(f"http://{board}:8080/", timeout=5)
            while stats["run"]:
                b = r.read(4096)
                if not b:
                    break
                stats["bytes"] += len(b)
                stats["frames"] += b.count(b"\xff\xd8\xff")
            r.close()
        except OSError:
            pass
        if stats["bytes"] == 0:
            stats["busy"] = True
    t = threading.Thread(target=pull, daemon=True)
    info("Video: 15 s of video stream and web requests at the same time...")
    t0 = time.time()
    t.start()
    time.sleep(1)
    load = probes(board, 40, 0.3)
    stats["run"] = False
    t.join(3)
    dt = time.time() - t0
    print()
    print(f"  {'':14}{'failed':>8}{'median':>10}{'worst':>10}")
    for label, (l, m, x) in (("idle", idle), ("with video", load)):
        print(f"  {label:14}{l:7.0f}%{(m or 0):8.0f}ms{(x or 0):8.0f}ms")
    if stats["busy"]:
        warn("The video was busy: another page shows it (one viewer at a time). The test above")
        warn("still counts that page's video; close it to measure with this computer's video.")
    else:
        kbs = stats["bytes"] / 1024 / dt
        print(f"\n  🎥 video: {stats['frames'] / dt:.1f} pictures/s, {kbs:.0f} kB/s ({kbs * 8 / 1024:.1f} Mbit/s)")
    if (load[2] or 0) > 3 * max(idle[2] or 1, 50):
        info("The video slows everything down: lower 'Video size' or raise 'Camera JPEG quality' (20-30),")
        info("or turn on the 'Wi-Fi saver' (newer firmware) to do it only when the signal is weak.")
    else:
        info("The link copes with the video.")
    return 0

def wifi_channels(board=None):
    title("📶 2.4 GHz channels around here")
    nets = [n for n in wifi_scan() if 1 <= n[1] <= 14]
    if not nets:
        bad("No Wi-Fi list (needs nmcli on Linux or netsh on Windows, and a Wi-Fi card).")
        return 1
    pc = pc_wifi()
    mine = pc[1] if pc and pc[1] <= 14 else None
    busy = {}
    for ch in range(1, 14):
        # channels closer than 5 apart overlap; strong neighbours count more
        busy[ch] = sum(s / 100 * max(0, 1 - abs(ch - c2) / 5) for _, c2, s in nets)
    for ch in range(1, 14):
        names = [f"{s or '(hidden)'} {sig}%" for s, c2, sig in nets if c2 == ch]
        bar = "█" * round(busy[ch] * 4)
        mark = c("33;1", "  ◀ your network") if ch == mine else ""
        print(f"  ch {ch:2}  {bar:24} {dim(', '.join(names)[:70])}{mark}")
    best = min((1, 6, 11), key=lambda ch: busy[ch])
    print()
    if mine:
        if mine == best or busy[mine] <= busy[best] * 1.2:
            ok(f"Channel {mine} is a good choice here.")
        else:
            info(f"Channel {best} is calmer than {mine}: change it in the router (2.4 GHz, 20 MHz width),")
            info("then restart the robot. Use 1, 6 or 11: the others overlap two of them.")
    else:
        info(f"The calmest of 1 / 6 / 11 here: channel {best}.")
    return 0

def cmd_wifi(board, what="check"):
    return {"check": wifi_check, "watch": wifi_watch, "video": wifi_video,
            "channels": lambda b: wifi_channels(b)}.get(what, wifi_check)(board)

# ---------------------------------------------------------------- main
def main(argv):
    if not argv or argv[0] in ("-h", "--help", "help"):
        print(__doc__)
        return 0
    if argv[0] == "find":
        return cmd_find()
    if argv[0] == "channels":
        return wifi_channels()
    if argv[0] == "boards":
        return cmd_boards()
    if argv[0] == "rollcall":
        return cmd_rollcall()
    if argv[0] == "sing":
        return cmd_sing(argv[1] if len(argv) > 1 else None)
    if argv[0] == "orchestra":
        return cmd_orchestra(argv[1] if len(argv) > 1 else "jacques")
    if argv[0] == "wave":
        return cmd_wave(argv[1] if len(argv) > 1 else 3)
    if argv[0] == "conga":
        a = argv[1:]
        secs = next((x for x in a if re.fullmatch(r"\d+(\.\d+)?", x)), 1.5)
        lead = next((x for x in a if x != secs), None)
        return cmd_conga(lead, secs)
    if argv[0] == "load-all":
        if len(argv) < 2:
            print(__doc__); return 1
        return cmd_load_all(argv[1])
    if len(argv) < 2:
        print(__doc__)
        return 1
    board, cmd, rest = resolve(argv[0]), argv[1], argv[2:]
    yes = "-y" in rest
    rest = [a for a in rest if a != "-y"]
    table = {
        "status": lambda: cmd_status(board),
        "identify": lambda: cmd_identify(board),
        "menu": lambda: cmd_menu(board),
        "list": lambda: cmd_list(board, rest[0] if rest else None),
        "get": lambda: cmd_get(board, " ".join(rest)),
        "set": lambda: cmd_set(board, rest[0], " ".join(rest[1:]), yes),
        "press": lambda: cmd_set(board, " ".join(rest), "press", yes),
        "drive": lambda: cmd_drive(board),
        "snap": lambda: cmd_snap(board, rest[0] if rest else None),
        "watch": lambda: cmd_watch(board, bool(rest and rest[0] == "logs")),
        "save": lambda: cmd_save(board, rest[0]),
        "load": lambda: cmd_load(board, rest[0]),
        "wifi": lambda: cmd_wifi(board, rest[0] if rest else "check"),
        "turtle": lambda: cmd_turtle(board, rest[0], len(rest) > 1 and rest[1] == "run", yes),
    }
    if cmd not in table or (cmd in ("get", "press", "save", "load", "turtle") and not rest) or (cmd == "set" and len(rest) < 2):
        print(__doc__)
        return 1
    rc = table[cmd]()
    if cmd not in ("snap",):
        remember(board)
    return rc

if __name__ == "__main__":
    try:
        sys.exit(main(sys.argv[1:]))
    except Fail as e:
        bad(str(e))
        sys.exit(1)
    except KeyboardInterrupt:
        print()
        sys.exit(130)
