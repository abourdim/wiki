// demo_logic.h - the parts of the demos that don't need the ESP32
// (included by demo.h, and by tests/test_demo_logic.cpp on a PC):
//   modes      : the Demo mode numbers (same order as the "Demo mode" select)
//   jpeg_size  : width and height from a JPEG header
//   turtle     : tiny drive language, F50 R90 REPEAT 4 [ ... ]
//   morse      : Morse tables, key decoder, sender
//   lab        : Lab mode names, binary, Game of Life, line finder,
//                theremin notes, Wi-Fi signal bar
#pragma once

#include <algorithm>
#include <cctype>
#include <cmath>
#include <cstddef>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <string>
#include <vector>

namespace demo {

// ------------------------------------------------------------------ demo modes
// Index of the "Demo mode" select options (and "Start in", which stops at Sumo)
enum Mode : int {
  MODE_OFF = 0, MODE_EXPLORER, MODE_MOTH, MODE_GUARD, MODE_FOLLOW, MODE_TURTLE, MODE_SUMO, MODE_MAXPOWER,
  MODE_LINE, MODE_COUNT
};

// Index of the "Lab mode" select options (🧪 Lab group)
enum Lab : int {
  LAB_OFF = 0, LAB_THEREMIN, LAB_CHAMELEON, LAB_LOGGER, LAB_WIFI_HUNT,
  LAB_BINARY_CLOCK, LAB_BINARY_QUIZ, LAB_LIFE, LAB_QR, LAB_COUNT
};

// ------------------------------------------------------------------ driving
// Differential mix: x turns (-1 left .. 1 right), y drives (-1 back .. 1 forward).
// The wheel outputs are kept within -1 .. 1, then scaled by k (Speed, 0 .. 1).
inline void mix(float x, float y, float k, float &l, float &r) {
  l = y + x;
  r = y - x;
  const float m = std::max(std::fabs(l), std::fabs(r));
  if (m > 1) { l /= m; r /= m; }
  l *= k;
  r *= k;
}

// Ramp up only: slowing down, stopping and reversing are immediate
// (a reversal drops to 0 first, then ramps up the other way).
inline float ramp(float cur, float tgt, float step) {
  if (tgt == 0 || cur * tgt < 0) cur = 0;
  if (std::fabs(tgt) <= std::fabs(cur)) return tgt;
  return tgt > cur ? std::min(cur + step, tgt) : std::max(cur - step, tgt);
}

// ------------------------------------------------------------------ JPEG size
// Width and height from the JPEG frame header (SOFn marker)
inline bool jpeg_size(const uint8_t *p, size_t n, int &w, int &h) {
  if (n < 4 || p[0] != 0xFF || p[1] != 0xD8) return false;
  size_t i = 2;
  while (i + 9 < n) {
    if (p[i] != 0xFF) { i++; continue; }
    const uint8_t m = p[i + 1];
    if (m == 0xFF) { i++; continue; }                               // fill byte
    if (m == 0x01 || (m >= 0xD0 && m <= 0xD8)) { i += 2; continue; }  // markers without a length
    if (m >= 0xC0 && m <= 0xCF && m != 0xC4 && m != 0xC8 && m != 0xCC) {
      h = (p[i + 5] << 8) | p[i + 6];
      w = (p[i + 7] << 8) | p[i + 8];
      return w > 0 && h > 0;
    }
    if (m == 0xDA || m == 0xD9) return false;                       // scan / end before a frame header
    i += 2 + ((p[i + 2] << 8) | p[i + 3]);
  }
  return false;
}

// ------------------------------------------------------------------ turtle
// Program: commands separated by spaces, commas or new lines, case does not matter.
//   F n / B n   forward / back n cm        L n / R n   turn left / right n degrees
//   W n         wait n ms                  BEEP        short beep
//   SPEED n     set the Speed slider (20..100 %)
//   REPEAT n [ ... ]   repeat the block n times (blocks can be nested)
// The number may be glued to the command (F50) or separate (F 50).
namespace turtle {

enum Op : uint8_t { FWD, BACK, LEFT, RIGHT, WAIT, BEEP, SPEED };
struct Step { Op op; float value; };
static const char *const OP_NAMES[] = {"F", "B", "L", "R", "W", "BEEP", "SPEED"};

static std::vector<Step> steps;
static size_t pc = 0;
static std::string error;

inline std::vector<std::string> tokenize(const std::string &src) {
  std::vector<std::string> out;
  std::string cur;
  auto flush = [&]() { if (!cur.empty()) { out.push_back(cur); cur.clear(); } };
  for (char c : src) {
    if (c == '[' || c == ']') { flush(); out.push_back(std::string(1, c)); }
    else if (c == ' ' || c == ',' || c == ';' || c == '\n' || c == '\r' || c == '\t') flush();
    else cur += (char) toupper((unsigned char) c);
  }
  flush();
  return out;
}

inline bool is_number(const std::string &t) {
  if (t.empty()) return false;
  for (char c : t) if (!isdigit((unsigned char) c) && c != '.') return false;
  return true;
}

// parse tokens[i..] until "]" (depth > 0) or the end; append to out
inline bool parse(const std::vector<std::string> &tk, size_t &i, std::vector<Step> &out, int depth) {
  while (i < tk.size()) {
    const std::string t = tk[i++];
    if (t == "]") {
      if (depth > 0) return true;
      error = "']' without '['";
      return false;
    }
    if (t == "REPEAT" || t == "RP") {
      if (i >= tk.size() || !is_number(tk[i])) { error = "REPEAT needs a number"; return false; }
      // 1..400 (more could never fit in 400 steps; a huge n with an empty block
      // would spin here for seconds and trip the watchdog)
      const std::string &nt = tk[i++];
      const int n = nt.size() <= 3 ? atoi(nt.c_str()) : 0;
      if (n < 1 || n > 400) { error = "REPEAT n: n must be 1 to 400"; return false; }
      if (i >= tk.size() || tk[i] != "[") { error = "REPEAT n needs [ ... ]"; return false; }
      i++;
      std::vector<Step> block;
      if (!parse(tk, i, block, depth + 1)) return false;
      if (block.empty()) continue;                         // REPEAT 5 [ ] does nothing
      for (int k = 0; k < n; k++) {
        if (out.size() + block.size() > 400) { error = "program too long (400 steps max)"; return false; }
        out.insert(out.end(), block.begin(), block.end());
      }
      continue;
    }
    // split "F50" into "F" + "50"
    size_t cut = 0;
    while (cut < t.size() && isalpha((unsigned char) t[cut])) cut++;
    const std::string cmd = t.substr(0, cut);
    std::string num = t.substr(cut);
    Op op;
    if (cmd == "F" || cmd == "FD" || cmd == "FORWARD") op = FWD;
    else if (cmd == "B" || cmd == "BK" || cmd == "BACK") op = BACK;
    else if (cmd == "L" || cmd == "LT" || cmd == "LEFT") op = LEFT;
    else if (cmd == "R" || cmd == "RT" || cmd == "RIGHT") op = RIGHT;
    else if (cmd == "W" || cmd == "WAIT") op = WAIT;
    else if (cmd == "BEEP") op = BEEP;
    else if (cmd == "SPEED") op = SPEED;
    else { error = "unknown command '" + t + "'"; return false; }
    if (op != BEEP && num.empty()) {
      if (i < tk.size() && is_number(tk[i])) num = tk[i++];
      else { error = "'" + cmd + "' needs a number"; return false; }
    }
    if (!num.empty() && !is_number(num)) { error = "bad number in '" + t + "'"; return false; }
    if (out.size() >= 400) { error = "program too long (400 steps max)"; return false; }
    out.push_back({op, num.empty() ? 0.0f : (float) atof(num.c_str())});
  }
  if (depth > 0) { error = "missing ']'"; return false; }
  return true;
}

inline bool compile(const std::string &src) {
  steps.clear();
  error.clear();
  pc = 0;
  const auto tk = tokenize(src);
  size_t i = 0;
  if (!parse(tk, i, steps, 0)) { steps.clear(); return false; }
  if (steps.empty()) { error = "empty program"; return false; }
  return true;
}

// How long a move step runs, in ms. cm_s / deg_s are measured at the Speed
// slider; a SPEED step runs at run_speed instead, so the move is stretched to
// cover the same distance or angle. WAIT is its own time; BEEP and SPEED: 0.
inline uint32_t step_ms(const Step &st, float cm_s, float deg_s, float slider, float run_speed) {
  const float stretch = std::max(1.0f, slider) / std::max(1.0f, run_speed);
  cm_s = std::max(1.0f, cm_s);
  deg_s = std::max(1.0f, deg_s);
  switch (st.op) {
    case FWD: case BACK: return (uint32_t) (st.value / cm_s * 1000 * stretch);
    case LEFT: case RIGHT: return (uint32_t) (st.value / deg_s * 1000 * stretch);
    case WAIT: return (uint32_t) st.value;
    default: return 0;
  }
}

inline std::string describe(const Step &st) {
  char b[24];
  if (st.op == BEEP) return "BEEP";
  snprintf(b, sizeof(b), "%s %g", OP_NAMES[st.op], st.value);
  return b;
}

}  // namespace turtle

// ------------------------------------------------------------------ morse
namespace morse {

static const char *const LETTERS[26] = {".-",   "-...", "-.-.", "-..",  ".",   "..-.", "--.",  "....", "..",
                                        ".---", "-.-",  ".-..", "--",   "-.",  "---",  ".--.", "--.-", ".-.",
                                        "...",  "-",    "..-",  "...-", ".--", "-..-", "-.--", "--.."};
static const char *const DIGITS[10] = {"-----", ".----", "..---", "...--", "....-",
                                       ".....", "-....", "--...", "---..", "----."};

inline const char *encode(char c) {
  c = (char) toupper((unsigned char) c);
  if (c >= 'A' && c <= 'Z') return LETTERS[c - 'A'];
  if (c >= '0' && c <= '9') return DIGITS[c - '0'];
  if (c == '?') return "..--..";
  if (c == '.') return ".-.-.-";
  if (c == '!') return "-.-.--";
  return nullptr;
}

inline char decode(const std::string &sym) {
  for (int i = 0; i < 26; i++) if (sym == LETTERS[i]) return (char) ('A' + i);
  for (int i = 0; i < 10; i++) if (sym == DIGITS[i]) return (char) ('0' + i);
  if (sym == "..--..") return '?';
  if (sym == ".-.-.-") return '.';
  if (sym == "-.-.--") return '!';
  return '#';                                     // unknown pattern
}

// ---- receiver (the switch is the key)
static std::string symbol;                        // dots and dashes of the letter being keyed
static std::string received;                      // decoded text
static uint32_t down_ms = 0, up_ms = 0;
static bool space_done = true;

inline void key_down(uint32_t now) { down_ms = now; }
inline void key_up(uint32_t now, uint32_t unit) {
  const uint32_t len = now - down_ms;
  symbol += len < unit * 2 ? '.' : '-';           // a dash is 3 units, split at 2
  if (symbol.size() > 7) symbol.erase(0, symbol.size() - 7);
  up_ms = now;
  space_done = false;
}
// call often: closes a letter after 3 silent units, a word after 7.
// Returns true when the received text changed.
inline bool tick(uint32_t now, uint32_t unit, bool key_is_down) {
  if (key_is_down || up_ms == 0) return false;
  const uint32_t gap = now - up_ms;
  if (!symbol.empty() && gap > unit * 3) {
    received += decode(symbol);
    symbol.clear();
    if (received.size() > 60) received.erase(0, received.size() - 60);
    return true;
  }
  if (symbol.empty() && !space_done && gap > unit * 7) {
    received += ' ';
    space_done = true;
    return true;
  }
  return false;
}

// ---- sender: text -> on/off durations in units
struct Beat { bool on; uint8_t units; int16_t char_index; };
static std::vector<Beat> beats;
static size_t beat = 0;
static uint32_t beat_end = 0;
static std::string sending;
static int sending_index = -1;                    // character being sent, for the OLED

inline void prepare(const std::string &text) {
  beats.clear();
  beat = 0;
  beat_end = 0;
  sending = text;
  for (size_t i = 0; i < text.size(); i++) {
    if (text[i] == ' ') {                          // word gap: 7 units in all
      if (!beats.empty() && !beats.back().on) beats.back().units = 7;   // replaces the letter gap
      else beats.push_back({false, 7, (int16_t) i});
      continue;
    }
    const char *code = encode(text[i]);
    if (code == nullptr) continue;
    for (const char *c = code; *c; c++) {
      beats.push_back({true, (uint8_t) (*c == '.' ? 1 : 3), (int16_t) i});
      beats.push_back({false, 1, (int16_t) i});    // gap inside a letter
    }
    beats.back().units = 3;                        // gap between letters
  }
}

}  // namespace morse
// ------------------------------------------------------------------ lab helpers
namespace lab {

// "10110" with leading zeros, most significant bit first
inline std::string to_binary(unsigned n, int bits) {
  std::string b(bits, '0');
  for (int i = 0; i < bits; i++)
    if (n & (1u << i)) b[bits - 1 - i] = '1';
  return b;
}

// ---- Game of Life on a 1-bit picture (bit i = pixel i, i = y * w + x, LSB first,
// the OLED viewfinder layout). The edges wrap around (a torus). Returns live cells.
inline bool bit_get(const uint8_t *b, int i) { return (b[i >> 3] >> (i & 7)) & 1; }
inline void bit_set(uint8_t *b, int i) { b[i >> 3] |= (uint8_t) (1 << (i & 7)); }
inline int life_step(const uint8_t *in, uint8_t *out, int w, int h) {
  int alive = 0;
  for (int i = 0; i < w * h / 8; i++) out[i] = 0;
  for (int y = 0; y < h; y++) {
    const int ym = (y + h - 1) % h, yp = (y + 1) % h;
    for (int x = 0; x < w; x++) {
      const int xm = (x + w - 1) % w, xp = (x + 1) % w;
      const int n = bit_get(in, ym * w + xm) + bit_get(in, ym * w + x) + bit_get(in, ym * w + xp) +
                    bit_get(in, y * w + xm) + bit_get(in, y * w + xp) +
                    bit_get(in, yp * w + xm) + bit_get(in, yp * w + x) + bit_get(in, yp * w + xp);
      const bool live = bit_get(in, y * w + x);
      if (n == 3 || (live && n == 2)) { bit_set(out, y * w + x); alive++; }
    }
  }
  return alive;
}

// ---- Line finder: where is the tape line in the bottom rows of a grey picture?
// gray: w x h, 0 (black) .. 255. Looks at the last `band` rows. x: -1 (left) .. 1
// (right). False when there is no clear line (too little contrast, or the "line"
// covers most of the width: then it is the floor or a shadow, not tape).
inline bool line_find(const int16_t *gray, int w, int h, int band, bool light_line, float &x, int &contrast) {
  if (w < 4 || band < 1 || band > h) return false;
  std::vector<int> col(w, 0);
  for (int y = h - band; y < h; y++)
    for (int i = 0; i < w; i++) col[i] += gray[y * w + i];
  int lo = col[0], hi = col[0];
  for (int i = 0; i < w; i++) { lo = std::min(lo, col[i]); hi = std::max(hi, col[i]); }
  contrast = (hi - lo) / band;
  if (contrast < 40) return false;                       // all the same: no line
  const int thr = light_line ? hi - (hi - lo) * 2 / 5 : lo + (hi - lo) * 2 / 5;
  long sum = 0, n = 0;
  for (int i = 0; i < w; i++) {
    const bool on = light_line ? col[i] >= thr : col[i] <= thr;
    if (on) { sum += i; n++; }
  }
  if (n == 0 || n > w / 2) return false;                 // too wide to be a tape line
  x = ((float) sum / n) / (w - 1) * 2 - 1;
  return true;
}

// ---- Theremin: light level (0 dark .. ~100) -> a note of the C major pentatonic
// scale over 3 octaves (15 notes, C4 .. A6). Brighter = higher. note: 0 .. 14.
inline float theremin_hz(float level, int &note) {
  static const float base[5] = {261.63f, 293.66f, 329.63f, 392.00f, 440.00f};   // C D E G A
  float t = (level - 10.0f) / 70.0f;                    // 10 .. 80 covers a room
  t = std::max(0.0f, std::min(1.0f, t));
  note = std::min(14, (int) (t * 15));
  return base[note % 5] * (float) (1 << (note / 5));
}
inline const char *note_name(int note) {
  static const char *const n[5] = {"C", "D", "E", "G", "A"};
  return n[((note % 5) + 5) % 5];
}

// ---- Wi-Fi treasure hunt: signal in dBm -> LEDs lit, 0 (-90 dBm or less) .. 16 (-35 or more)
inline int rssi_leds(int dbm) {
  if (dbm >= 0) return 0;                                // no signal reading
  const int n = (dbm + 90) * 16 / 55;
  return std::max(0, std::min(16, n));
}

}  // namespace lab

}  // namespace demo
