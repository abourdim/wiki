// PC tests for demo_logic.h (no ESP32 needed): ./run.sh
// Covers the Turtle parser, the Morse encoder / decoder / key timing,
// jpeg_size() and the Demo mode numbers.
#include "../demo_logic.h"

#include <cmath>
#include <cstdio>
#include <string>
#include <vector>

static int fails = 0, checks = 0;
#define CHECK(cond)                                                     \
  do {                                                                  \
    checks++;                                                           \
    if (!(cond)) {                                                      \
      fails++;                                                          \
      std::printf("FAIL %s:%d  %s\n", __FILE__, __LINE__, #cond);       \
    }                                                                   \
  } while (0)

namespace t = demo::turtle;
namespace m = demo::morse;

static bool compiles(const char *src) { return t::compile(src); }

static void test_turtle() {
  CHECK(compiles("REPEAT 4 [F30 R90]"));
  CHECK(t::steps.size() == 8);
  CHECK(t::steps[0].op == t::FWD && t::steps[0].value == 30);
  CHECK(t::steps[1].op == t::RIGHT && t::steps[1].value == 90);
  CHECK(t::pc == 0);

  CHECK(compiles("f 50, l 45; beep\nW300 SPEED 40 B10"));   // spaces, commas, lower case
  CHECK(t::steps.size() == 6);
  CHECK(t::steps[2].op == t::BEEP);
  CHECK(t::steps[4].op == t::SPEED && t::steps[4].value == 40);

  CHECK(compiles("REPEAT 2 [REPEAT 3 [F1] R90]"));           // nested
  CHECK(t::steps.size() == 8);

  CHECK(compiles("REPEAT 5 [ ] F1"));                        // empty block is skipped
  CHECK(t::steps.size() == 1);

  // errors
  CHECK(!compiles(""));
  CHECK(t::error == "empty program");
  CHECK(!compiles("REPEAT 5 [ ]"));                           // nothing left
  CHECK(!compiles("X5"));
  CHECK(t::error.find("unknown command") == 0);
  CHECK(!compiles("F"));
  CHECK(!compiles("REPEAT 0 [F1]"));
  CHECK(!compiles("REPEAT 401 [F1]"));
  CHECK(!compiles("REPEAT 999999999 [ ]"));                   // no long loop, just an error
  CHECK(!compiles("REPEAT 3 [F1"));
  CHECK(t::error == "missing ']'");
  CHECK(!compiles("F1 ]"));
  CHECK(!compiles("REPEAT 4 F1"));
  CHECK(!compiles("REPEAT 400 [F1 F1]"));                     // 800 steps > 400
  CHECK(t::error.find("too long") != std::string::npos);
  CHECK(compiles("REPEAT 400 [F1]"));                         // exactly 400 is fine
  CHECK(t::steps.size() == 400);

  CHECK(t::describe({t::FWD, 30}) == "F 30");
  CHECK(t::describe({t::BEEP, 0}) == "BEEP");
}

static void test_morse() {
  CHECK(std::string(m::encode('s')) == "...");
  CHECK(std::string(m::encode('0')) == "-----");
  CHECK(m::encode('#') == nullptr);
  CHECK(m::decode("...-") == 'V');
  CHECK(m::decode("........") == '#');
  for (char c = 'A'; c <= 'Z'; c++) CHECK(m::decode(m::encode(c)) == c);

  // sender: S O S = 3 + 3 + 3 symbols, each an on beat and an off beat
  m::prepare("SOS");
  CHECK(m::beats.size() == 18);
  CHECK(m::beats[0].on && m::beats[0].units == 1);           // dot
  CHECK(m::beats[6].on && m::beats[6].units == 3);           // dash (O)
  CHECK(!m::beats[5].on && m::beats[5].units == 3);          // gap between letters
  m::prepare("E E");                                          // dot, gap, dot, gap
  CHECK(m::beats.size() == 4 && !m::beats[1].on && m::beats[1].units == 7);   // word gap = 7 units
  m::prepare(" E");                                           // leading space: its own gap
  CHECK(m::beats.size() == 3 && !m::beats[0].on && m::beats[0].units == 7);

  // receiver: unit 100 ms, a dot is < 200 ms, a dash longer
  m::symbol.clear(); m::received.clear(); m::up_ms = 0;
  uint32_t now = 1000;
  for (int k = 0; k < 3; k++) { m::key_down(now); now += 100; m::key_up(now, 100); now += 100; }
  CHECK(m::symbol == "...");
  CHECK(!m::tick(now + 200, 100, false));                      // 3 units not over yet
  CHECK(m::tick(now + 301, 100, false));                       // letter closed
  CHECK(m::received == "S");
  CHECK(m::tick(now + 701, 100, false));                       // word gap
  CHECK(m::received == "S ");
  m::key_down(now + 1000); m::key_up(now + 1300, 100);
  CHECK(m::symbol == "-");
}

// A tiny JPEG header: SOI, APP0 (16 bytes), SOF0 with height / width
static std::vector<uint8_t> jpeg_header(int w, int h, uint8_t sof = 0xC0) {
  std::vector<uint8_t> j = {0xFF, 0xD8, 0xFF, 0xE0, 0x00, 0x10};
  for (int k = 0; k < 14; k++) j.push_back(0);
  j.insert(j.end(), {0xFF, sof, 0x00, 0x11, 0x08, (uint8_t) (h >> 8), (uint8_t) h, (uint8_t) (w >> 8), (uint8_t) w,
                     0x03, 0, 0, 0, 0, 0, 0, 0, 0, 0});
  return j;
}

static void test_jpeg_size() {
  int w = 0, h = 0;
  auto j = jpeg_header(320, 240);
  CHECK(demo::jpeg_size(j.data(), j.size(), w, h) && w == 320 && h == 240);
  j = jpeg_header(1600, 1200, 0xC2);                           // progressive
  CHECK(demo::jpeg_size(j.data(), j.size(), w, h) && w == 1600 && h == 1200);
  j = jpeg_header(320, 240, 0xC4);                             // DHT, not a frame header
  CHECK(!demo::jpeg_size(j.data(), j.size(), w, h));
  j = jpeg_header(320, 240);
  CHECK(!demo::jpeg_size(j.data(), 22, w, h));                 // cut before the size
  const uint8_t not_jpeg[] = {0x89, 'P', 'N', 'G', 0, 0, 0, 0, 0, 0, 0, 0};
  CHECK(!demo::jpeg_size(not_jpeg, sizeof(not_jpeg), w, h));
  const uint8_t sos_first[] = {0xFF, 0xD8, 0xFF, 0xDA, 0x00, 0x08, 0, 0, 0, 0, 0, 0};
  CHECK(!demo::jpeg_size(sos_first, sizeof(sos_first), w, h));
}

static bool near(float a, float b) { return std::fabs(a - b) < 1e-4f; }

static void test_driving() {
  float l, r;
  demo::mix(0, 1, 1, l, r);   CHECK(near(l, 1) && near(r, 1));        // forward
  demo::mix(1, 0, 1, l, r);   CHECK(near(l, 1) && near(r, -1));       // spin right
  demo::mix(0.5f, 0.5f, 1, l, r); CHECK(near(l, 1) && near(r, 0));    // left wheel only
  demo::mix(1, 1, 1, l, r);   CHECK(near(l, 1) && near(r, 0));        // kept within -1 .. 1
  demo::mix(0, -1, 0.6f, l, r); CHECK(near(l, -0.6f) && near(r, -0.6f));   // Speed 60 %

  CHECK(near(demo::ramp(0, 1, 0.1f), 0.1f));                         // speeding up: one step
  CHECK(near(demo::ramp(0.95f, 1, 0.1f), 1));                        // never past the target
  CHECK(near(demo::ramp(0.8f, 0.3f, 0.1f), 0.3f));                   // slowing down: at once
  CHECK(near(demo::ramp(0.8f, 0, 0.1f), 0));                         // stop: at once
  CHECK(near(demo::ramp(0.8f, -1, 0.1f), -0.1f));                    // reverse: from 0
  CHECK(near(demo::ramp(-0.5f, -1, 0.1f), -0.6f));                   // backwards, speeding up
}

static void test_turtle_timing() {
  // calibrated 20 cm/s and 180 deg/s at Speed 60 %
  CHECK(t::step_ms({t::FWD, 30}, 20, 180, 60, 60) == 1500);
  CHECK(t::step_ms({t::RIGHT, 90}, 20, 180, 60, 60) == 500);
  CHECK(t::step_ms({t::FWD, 30}, 20, 180, 60, 30) == 3000);          // SPEED 30: twice as long
  CHECK(t::step_ms({t::LEFT, 90}, 20, 180, 60, 100) == 300);         // faster: shorter
  CHECK(t::step_ms({t::WAIT, 300}, 20, 180, 60, 30) == 300);         // waits are not stretched
  CHECK(t::step_ms({t::BEEP, 0}, 20, 180, 60, 60) == 0);
  // ramp compensation: at 60 % the start takes 240 ms and loses half of it
  CHECK(t::step_ms({t::FWD, 30}, 20, 180, 60, 60, 400) == 1620);
  CHECK(t::step_ms({t::RIGHT, 90}, 20, 180, 60, 100, 400) == 500);  // 300 ms + 200 ms ramp
  CHECK(t::step_ms({t::WAIT, 300}, 20, 180, 60, 60, 400) == 300);   // waits: no ramp
  CHECK(t::step_ms({t::FWD, 10}, 0, 0, 0, 0) == 10000);              // bad settings: no divide by 0
}

static void test_modes() {
  // must match the "Demo mode" options in esp32_cam_plugin.yaml
  CHECK(demo::MODE_OFF == 0);
  CHECK(demo::MODE_SUMO == 6);
  CHECK(demo::MODE_MAXPOWER == 7);
  CHECK(demo::MODE_LINE == 8);
  CHECK(demo::MODE_CARDS == 9 && demo::MODE_MAZE == 10 && demo::MODE_HUNT == 11);
  CHECK(demo::MODE_CODER == 12 && demo::MODE_JEDI == 13 && demo::MODE_COUNT == 14);
  // cards held up one by one
  demo::CardReader cr;
  CHECK(cr.feed(demo::COL_RED) == demo::COL_NONE);                  // one picture: not yet
  CHECK(cr.feed(demo::COL_RED) == demo::COL_RED);                   // two in a row: taken
  CHECK(cr.feed(demo::COL_RED) == demo::COL_NONE);                  // still held: once only
  CHECK(cr.feed(demo::COL_GREEN) == demo::COL_NONE);
  CHECK(cr.feed(demo::COL_GREEN) == demo::COL_GREEN);               // another colour: no gap needed
  CHECK(cr.feed(demo::COL_NONE) == demo::COL_NONE);                 // taken away
  CHECK(cr.feed(demo::COL_GREEN) == demo::COL_NONE);
  CHECK(cr.feed(demo::COL_GREEN) == demo::COL_GREEN);               // the same colour again
  CHECK(std::string(demo::card_command(demo::COL_BLUE)) == "L90");
  CHECK(std::string(demo::card_command(demo::COL_NONE)) == "");
  // live map: 1 s full forward at the calibration speed = cm_s ahead
  float ox = 0, oy = 0, oh = 0;
  demo::odo_step(ox, oy, oh, 0.6f, 0.6f, 0.6f, 20, 180, 1.0f);
  CHECK(std::fabs(oy - 20) < 0.01f && std::fabs(ox) < 0.01f);
  demo::odo_step(ox, oy, oh, 0.6f, -0.6f, 0.6f, 20, 180, 0.5f);      // half a second turning right
  CHECK(std::fabs(oh - 90) < 0.01f);
  demo::odo_step(ox, oy, oh, 0.3f, 0.3f, 0.6f, 20, 180, 1.0f);       // half speed, now facing right
  CHECK(std::fabs(ox - 10) < 0.01f && std::fabs(oy - 20) < 0.01f);
  demo::odo_step(ox, oy, oh, -0.6f, 0.6f, 0.6f, 20, 180, 1.0f);      // turn left 180
  CHECK(std::fabs(oh - 270) < 0.01f);
  // colour cards / hunt: what the camera's average colour means
  CHECK(demo::classify_colour(200, 40, 40) == demo::COL_RED);
  CHECK(demo::classify_colour(40, 180, 60) == demo::COL_GREEN);
  CHECK(demo::classify_colour(40, 80, 200) == demo::COL_BLUE);
  CHECK(demo::classify_colour(210, 190, 40) == demo::COL_YELLOW);
  CHECK(demo::classify_colour(220, 140, 40) == demo::COL_YELLOW);   // orange-ish yellow paper
  CHECK(demo::classify_colour(200, 200, 195) == demo::COL_NONE);    // white floor
  CHECK(demo::classify_colour(120, 110, 100) == demo::COL_NONE);    // grey / beige floor
  CHECK(demo::classify_colour(30, 10, 10) == demo::COL_NONE);       // too dark
  // must match the "Lab mode" options
  CHECK(demo::LAB_OFF == 0 && demo::LAB_THEREMIN == 1 && demo::LAB_QR == 8 && demo::LAB_PET == 9 && demo::LAB_SIMON == 10 && demo::LAB_TREASURE == 11 && demo::LAB_COUNT == 12);
}

namespace lab = demo::lab;

static void test_binary() {
  CHECK(lab::to_binary(5, 4) == "0101");
  CHECK(lab::to_binary(0, 3) == "000");
  CHECK(lab::to_binary(23, 5) == "10111");
  CHECK(lab::to_binary(59, 6) == "111011");
}

// a 16 x 8 board (16 bytes), bit i = y * 16 + x
static void put(uint8_t *b, int x, int y) { lab::bit_set(b, y * 16 + x); }
static bool at(const uint8_t *b, int x, int y) { return lab::bit_get(b, y * 16 + x); }

static void test_life() {
  uint8_t a[16] = {0}, b[16];
  put(a, 5, 3); put(a, 6, 3); put(a, 7, 3);                    // blinker, flat
  CHECK(lab::life_step(a, b, 16, 8) == 3);
  CHECK(at(b, 6, 2) && at(b, 6, 3) && at(b, 6, 4) && !at(b, 5, 3) && !at(b, 7, 3));   // upright
  uint8_t c[16];
  lab::life_step(b, c, 16, 8);
  CHECK(at(c, 5, 3) && at(c, 6, 3) && at(c, 7, 3) && !at(c, 6, 2));                  // flat again

  uint8_t blk[16] = {0}, out[16];
  put(blk, 2, 2); put(blk, 3, 2); put(blk, 2, 3); put(blk, 3, 3);   // block: never changes
  CHECK(lab::life_step(blk, out, 16, 8) == 4);
  for (int i = 0; i < 16; i++) CHECK(out[i] == blk[i]);

  uint8_t lone[16] = {0};
  put(lone, 9, 4);                                              // one cell dies
  CHECK(lab::life_step(lone, out, 16, 8) == 0);

  uint8_t edge[16] = {0};                                       // blinker across the edge wraps
  put(edge, 15, 0); put(edge, 0, 0); put(edge, 1, 0);
  CHECK(lab::life_step(edge, out, 16, 8) == 3);
  CHECK(at(out, 0, 7) && at(out, 0, 0) && at(out, 0, 1));
}

static void test_line() {
  const int W = 32, H = 16;
  std::vector<int16_t> g(W * H, 200);                           // light floor
  float x = 0; int contrast = 0;
  CHECK(!lab::line_find(g.data(), W, H, 4, false, x, contrast));   // no line
  for (int y = 0; y < H; y++) for (int i = 24; i < 28; i++) g[y * W + i] = 30;   // dark tape, right
  CHECK(lab::line_find(g.data(), W, H, 4, false, x, contrast));
  CHECK(x > 0.5f && x < 0.8f);
  CHECK(contrast >= 150);
  for (auto &v : g) v = 200;
  for (int y = 0; y < H; y++) for (int i = 14; i < 18; i++) g[y * W + i] = 30;   // centre
  CHECK(lab::line_find(g.data(), W, H, 4, false, x, contrast) && x > -0.1f && x < 0.1f);
  CHECK(!lab::line_find(g.data(), W, H, 4, true, x, contrast));    // looking for a light line: none
  for (auto &v : g) v = 30;
  for (int y = 0; y < H; y++) for (int i = 2; i < 6; i++) g[y * W + i] = 220;    // white tape, left
  CHECK(lab::line_find(g.data(), W, H, 4, true, x, contrast) && x < -0.6f);
  for (auto &v : g) v = 30;
  for (int y = 0; y < H; y++) for (int i = 0; i < 24; i++) g[y * W + i] = 200;   // half the floor
  CHECK(!lab::line_find(g.data(), W, H, 4, true, x, contrast));    // too wide: a shadow, not tape
}

static void test_theremin_and_wifi() {
  int n = -1;
  CHECK(near(lab::theremin_hz(0, n), 261.63f) && n == 0);           // dark: lowest C
  CHECK(near(lab::theremin_hz(100, n), 1760.0f) && n == 14);        // bright: highest A
  int last = -1; bool rising = true;
  for (int l = 0; l <= 100; l += 5) { lab::theremin_hz((float) l, n); if (n < last) rising = false; last = n; }
  CHECK(rising);
  CHECK(std::string(lab::note_name(3)) == "G");
  CHECK(lab::rssi_leds(-95) == 0);
  CHECK(lab::rssi_leds(-30) == 16);
  CHECK(lab::rssi_leds(-62) == 8);
  CHECK(lab::rssi_leds(0) == 0);                                    // no reading
}

static void test_bright_spot() {
  int col[100];
  float x = 0, wide = 0;
  for (int i = 0; i < 100; i++) col[i] = 60;                 // a flat grey picture: no light
  CHECK(!demo::bright_spot(col, 100, 60, x, wide));
  for (int i = 80; i < 90; i++) col[i] = 250;                // a lamp on the right
  CHECK(demo::bright_spot(col, 100, 70, x, wide));
  CHECK(x > 0.6f && x < 0.8f);
  CHECK(wide > 0.09f && wide < 0.11f);
  for (int i = 0; i < 100; i++) col[i] = 60;
  for (int i = 5; i < 15; i++) col[i] = 240;                 // on the left
  CHECK(demo::bright_spot(col, 100, 70, x, wide) && x < -0.7f);
  for (int i = 0; i < 100; i++) col[i] = 60;
  for (int i = 45; i < 55; i++) col[i] = 230;                // straight ahead
  CHECK(demo::bright_spot(col, 100, 70, x, wide) && std::fabs(x) < 0.05f);
  for (int i = 0; i < 100; i++) col[i] = i < 70 ? 250 : 120; // right in front of it: wide
  CHECK(demo::bright_spot(col, 100, 180, x, wide) && wide > 0.6f);
  CHECK(!demo::bright_spot(col, 1, 0, x, wide));             // too small
}

static void test_finish_line() {
  namespace lab = demo::lab;
  const int w = 40, h = 30;
  static int16_t g[w * h];
  for (int i = 0; i < w * h; i++) g[i] = 200;                        // a light floor
  CHECK(!lab::finish_line(g, w, h, 6, false));
  for (int y = 24; y < 30; y++) for (int x = 18; x < 22; x++) g[y * w + x] = 30;   // the line itself: narrow
  CHECK(!lab::finish_line(g, w, h, 6, false));
  for (int y = 24; y < 30; y++) for (int x = 0; x < w; x++) g[y * w + x] = 30;     // a strip across: finish
  CHECK(lab::finish_line(g, w, h, 6, false));
  CHECK(!lab::finish_line(g, w, h, 6, true));                       // a light line track: not this
  for (int i = 0; i < w * h; i++) g[i] = 30;                         // all dark (a shadow): no
  CHECK(!lab::finish_line(g, w, h, 6, false));
  CHECK(!lab::finish_line(g, w, h, 20, false));                     // band too tall for the picture
}

int main() {
  test_finish_line();
  test_bright_spot();
  test_turtle();
  test_morse();
  test_jpeg_size();
  test_driving();
  test_turtle_timing();
  test_binary();
  test_life();
  test_line();
  test_theremin_and_wifi();
  test_modes();
  std::printf("%s: %d checks, %d failed\n", fails ? "FAIL" : "PASS", checks, fails);
  return fails ? 1 : 0;
}
