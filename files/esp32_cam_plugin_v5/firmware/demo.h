// demo.h - helpers for the ESP32-CAM plugin demo modes (included by esp32_cam_plugin.yaml)
//
//   picture    : JPEG frame -> 128x64 grey -> dithered 1-bit (viewfinder, photo)
//   tracking   : where something moved in the picture (eyes follow, Follow mode)
//   light      : OV2640 exposure x gain -> light level (moth mode)
//   motion     : JPEG frame size jumps -> motion score (guard dog)
//   eyes       : animated robot eyes for the OLED (blink, look around, moods)
//   tone       : the buzzer tones set by hand (Morse, max power), kept over tunes
//   (the Demo mode names, JPEG size, Turtle and Morse are in demo_logic.h,
//   which has no ESP32 code and is tested on a PC: tests/run.sh)
#pragma once

#include <string>
#include <vector>

#include <cmath>
#include <cstdint>
#include <cctype>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include "esp_camera.h"
#include "esp_heap_caps.h"
#include "esp_random.h"
#include "esp_wifi.h"      // Wi-Fi treasure: listen for one device (promiscuous)
#include "lwip/sockets.h" // Wi-Fi treasure: the treasure robot broadcasts
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "img_converters.h"
#include "esphome/components/display/display.h"
#include "esphome/core/hal.h"
#include "demo_logic.h"   // modes, jpeg_size, turtle, morse

namespace demo {

// ------------------------------------------------------------------ camera picture
// One JPEG decode feeds three users:
//   gray[]      128x64 auto-contrast grey picture (viewfinder, photo booth)
//   track_*     where something moved, from a 32x16 grid of brightness averages
static const int VF_W = 128, VF_H = 64;          // OLED size
// The JPEG is decoded at 1/2 scale (picture: 160x120 for 320x240) or 1/4 scale
// (tracking only, ~4x faster). The size comes from the JPEG itself, so any
// cam_resolution works; frames over MAX_DEC_PIXELS decoded pixels are skipped.
static const int MAX_DEC_PIXELS = 400 * 300;     // 800x600 at 1/2 scale
static const int GRID_W = 32, GRID_H = 16;       // motion grid: 4x4 OLED pixels per cell

static uint16_t *vf_rgb = nullptr;               // decoded RGB565, in PSRAM
static size_t vf_rgb_cap = 0;                    // its size in bytes

static int16_t gray[VF_W * VF_H];                // last picture, 0..255 after auto contrast
static uint8_t vf_buf[2][VF_W * VF_H / 8];       // viewfinder, 1 bit per OLED pixel: the
static volatile int vf_front = 0;                // OLED reads vf_buf[vf_front], the decoder
                                                 // fills the other one, then swaps (no tearing)
static uint8_t photo_bits[VF_W * VF_H / 8];      // photo booth picture
static bool vf_valid = false, photo_valid = false;
static uint32_t frames_decoded = 0;

// motion tracking
static uint8_t grid_prev[GRID_W * GRID_H];
static bool grid_valid = false;
static float track_x = 0, track_y = 0;           // -1 .. 1, image left/top = -1
static float track_strength = 0;                 // part of the picture that changed, 0 .. 1
static uint32_t track_ms = 0;                    // millis() of the last valid detection
static bool track_reset = false;                 // set when the robot moved: drop the old grid
static uint32_t decode_ms = 0;                   // how long the last decode took

// Lab / line follower results of each decode (written by the decoder task)
static volatile int color_r = 0, color_g = 0, color_b = 0;   // Chameleon: average colour, centre
static volatile uint32_t color_ms = 0;
static volatile bool want_line = false;          // line follower on: look for the line
static volatile bool line_light = false;         // a light line on a dark floor
static volatile bool line_ok = false;
static volatile float line_x = 0;                // -1 left .. 1 right
static volatile uint32_t line_ms = 0;
static volatile bool line_finish = false;        // a tape strip across the track (lap counter)
// Moth: the brightest spot of each decode (demo_logic.h bright_spot)
static volatile bool bright_ok = false;          // a light stands out in the picture
static volatile float bright_x = 0;              // where: -1 left .. 1 right
static volatile float bright_wide = 0;           // how much of the width it covers, 0 .. 1
static volatile uint32_t bright_ms = 0;
// Colour cards: the average colour of the floor just ahead (bottom quarter, centre third)
static volatile int floor_r = 0, floor_g = 0, floor_b = 0;
static volatile uint32_t floor_ms = 0;
// Colour hunt: where the colour hunt_target (demo_logic.h Colour) is in the picture
static volatile int hunt_target = -1;            // -1 = not hunting
static volatile bool hunt_ok = false;
static volatile float hunt_x = 0;                // -1 left .. 1 right
static volatile float hunt_wide = 0;             // part of the width it covers, 0 .. 1
static volatile uint32_t hunt_ms = 0;
// Guard dog: part of the picture that changed since the last decode (robot still)
static volatile float change_pct = 0;            // 0 .. 100
static volatile uint32_t change_ms = 0;

// Decode a frame into gray[] and update the motion tracking.
// still = false while the robot drives / the camera is covered: the whole
// picture changes then, so the frame only becomes the new reference.
// full = false: 1/4 scale decode, enough for the motion grid (the grey
// picture is then blocky, so only use it for tracking).
inline bool decode_gray(const uint8_t *jpg, size_t len, bool still, uint32_t now, bool full = true) {
  if (jpg == nullptr || len < 100) return false;
  const uint32_t t0 = millis();
  int jw = 0, jh = 0;
  if (!jpeg_size(jpg, len, jw, jh)) return false;
  const int scale = full ? 2 : 4;
  const int sw = jw / scale, sh = jh / scale;                     // pixels used below
  const int aw = (jw + scale - 1) / scale, ah = (jh + scale - 1) / scale;   // the decoder may round up
  if (sw < 1 || sh < 1 || aw * ah > MAX_DEC_PIXELS) return false;
  // jpg2rgb565 takes no buffer size: make sure the whole picture fits (+ 1 MCU row of slack)
  const size_t need = (size_t) aw * (ah + 16 / scale) * 2;
  if (need > vf_rgb_cap) {
    if (vf_rgb != nullptr) heap_caps_free(vf_rgb);
    vf_rgb = (uint16_t *) heap_caps_malloc(need, MALLOC_CAP_SPIRAM);
    vf_rgb_cap = vf_rgb != nullptr ? need : 0;
    if (vf_rgb == nullptr) return false;
  }
  if (!jpg2rgb565(jpg, len, (uint8_t *) vf_rgb, full ? JPG_SCALE_2X : JPG_SCALE_4X)) return false;

  static uint16_t grid_sum[GRID_W * GRID_H];
  memset(grid_sum, 0, sizeof(grid_sum));
  int lo = 255, hi = 0;
  long cr = 0, cg = 0, cb = 0, cn = 0;            // Chameleon: the centre third of the picture
  long fr = 0, fg = 0, fb = 0, fn = 0;            // Colour cards: the floor just ahead
  static int huntcol[VF_W];                       // Colour hunt: matching pixels per column
  const int target = hunt_target;
  if (target >= 0) memset(huntcol, 0, sizeof(huntcol));
  static int colmax[VF_W];                        // Moth: brightest pixel of each column
  long vsum = 0;
  memset(colmax, 0, sizeof(colmax));
  for (int y = 0; y < VF_H; y++) {
    const int sy = y * sh / VF_H;
    for (int x = 0; x < VF_W; x++) {
      const int sx = x * sw / VF_W;
      const uint16_t p = vf_rgb[sy * sw + sx];      // native-endian RGB565 (swap_color_bytes = 0)
      const int r = (p >> 11) << 3, g = ((p >> 5) & 0x3F) << 2, b = (p & 0x1F) << 3;
      if (x >= VF_W / 3 && x < VF_W * 2 / 3 && y >= VF_H / 3 && y < VF_H * 2 / 3) {
        cr += r; cg += g; cb += b; cn++;
      }
      if (y >= VF_H * 3 / 4 && x >= VF_W / 3 && x < VF_W * 2 / 3) { fr += r; fg += g; fb += b; fn++; }
      if (target >= 0 && classify_colour(r, g, b) == target) huntcol[x]++;
      const int v = (r * 77 + g * 150 + b * 29) >> 8;
      gray[y * VF_W + x] = (int16_t) v;
      grid_sum[(y / 4) * GRID_W + x / 4] += v;
      if (v > colmax[x]) colmax[x] = v;
      vsum += v;
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    }
  }

  // ---- motion: compare the grid with the previous frame
  uint8_t grid[GRID_W * GRID_H];
  for (int i = 0; i < GRID_W * GRID_H; i++) grid[i] = (uint8_t) (grid_sum[i] / 16);
  // Compare only two pictures both taken with the robot still: a picture taken
  // while turning, kept as the reference, would make the whole scene "move"
  // (a phantom hand) in the next comparison.
  static bool prev_still = false;
  if (grid_valid && still && prev_still && !track_reset) {
    int n = 0;
    float sx = 0, sy = 0, sw = 0;
    for (int gy = 0; gy < GRID_H; gy++)
      for (int gx = 0; gx < GRID_W; gx++) {
        const int i = gy * GRID_W + gx;
        const int d = abs((int) grid[i] - (int) grid_prev[i]);
        if (d < 18) continue;                      // ignore noise and slow light changes
        n++;
        sx += gx * d; sy += gy * d; sw += d;
      }
    track_strength = (float) n / (GRID_W * GRID_H);
    change_pct = track_strength * 100.0f;
    change_ms = now;
    // a few cells = a hand; almost everything = a light change or the robot moved
    if (n >= 3 && track_strength < 0.5f && sw > 0) {
      track_x = (sx / sw) / (GRID_W - 1) * 2 - 1;
      track_y = (sy / sw) / (GRID_H - 1) * 2 - 1;
      track_ms = now;
    }
  }
  memcpy(grid_prev, grid, sizeof(grid));
  grid_valid = true;
  prev_still = still && !track_reset;
  track_reset = false;

  // ---- auto contrast: stretch [lo, hi] to [0, 255]
  const int span = hi - lo < 24 ? 24 : hi - lo;
  for (int i = 0; i < VF_W * VF_H; i++) gray[i] = (int16_t) ((gray[i] - lo) * 255 / span);
  if (cn > 0) { color_r = cr / cn; color_g = cg / cn; color_b = cb / cn; color_ms = now; }
  if (fn > 0) { floor_r = fr / fn; floor_g = fg / fn; floor_b = fb / fn; floor_ms = now; }
  if (target >= 0) {                               // columns with 4+ matching pixels make the target
    float sx = 0; int cols = 0;
    for (int x = 0; x < VF_W; x++) if (huntcol[x] >= 4) { sx += x; cols++; }
    hunt_ok = cols >= 3;                           // a few columns: not a speck of noise
    if (hunt_ok) { hunt_x = sx / cols / (VF_W - 1) * 2 - 1; hunt_wide = (float) cols / VF_W; }
    hunt_ms = now;
  }
  {
    float bx = 0, bw = 0;
    bright_ok = bright_spot(colmax, VF_W, (int) (vsum / (VF_W * VF_H)), bx, bw);
    if (bright_ok) { bright_x = bx; bright_wide = bw; }
    bright_ms = now;
  }
  if (want_line) {                                 // the bottom 12 rows: the floor just ahead
    float lx = 0;
    int contrast = 0;
    line_ok = lab::line_find(gray, VF_W, VF_H, 12, line_light, lx, contrast);
    if (line_ok) line_x = lx;
    line_finish = lab::finish_line(gray, VF_W, VF_H, 12, line_light);   // a strip across: lap
    line_ms = now;
  }
  frames_decoded++;
  decode_ms = millis() - t0;
  return true;
}

// Floyd-Steinberg dithering of gray[] into a 1-bit picture (works on a copy)
inline void dither(uint8_t *bits) {
  static int16_t g[VF_W * VF_H];
  memcpy(g, gray, sizeof(g));
  memset(bits, 0, VF_W * VF_H / 8);
  for (int y = 0; y < VF_H; y++) {
    for (int x = 0; x < VF_W; x++) {
      const int i = y * VF_W + x;
      const int old = g[i];
      const int on = old >= 128;
      if (on) bits[i >> 3] |= (uint8_t) (1 << (i & 7));
      const int err = old - (on ? 255 : 0);
      if (x + 1 < VF_W) g[i + 1] += err * 7 / 16;
      if (y + 1 < VF_H) {
        if (x > 0) g[i + VF_W - 1] += err * 3 / 16;
        g[i + VF_W] += err * 5 / 16;
        if (x + 1 < VF_W) g[i + VF_W + 1] += err / 16;
      }
    }
  }
}

inline bool bit_at(const uint8_t *bits, int x, int y) {
  const int i = y * VF_W + x;
  return (bits[i >> 3] >> (i & 7)) & 1;
}
inline bool viewfinder_pixel(int x, int y) { return bit_at(vf_buf[vf_front], x, y); }

// ------------------------------------------------------------------ background decoder
// Decoding + dithering takes 60-200 ms. Doing it in on_image stalls the main
// loop (OLED, motors, web page), so frames are copied and decoded by a task
// on core 0. The main loop only picks up the results.
enum JobKind : uint8_t { JOB_TRACK = 0, JOB_VIEWFINDER, JOB_PHOTO };
static uint8_t *job_buf = nullptr;
static size_t job_cap = 0, job_len = 0;
static bool job_still = false;
static JobKind job_kind = JOB_TRACK;
static volatile bool job_busy = false;
static volatile bool vf_new = false;           // a new viewfinder picture is ready to show
static volatile bool photo_done = false;       // the photo booth picture is ready
static TaskHandle_t job_task = nullptr;

inline void job_loop(void *) {
  for (;;) {
    ulTaskNotifyTake(pdTRUE, portMAX_DELAY);
    const JobKind kind = job_kind;
    const bool ok = decode_gray(job_buf, job_len, job_still && kind != JOB_PHOTO, millis(), kind != JOB_TRACK);
    if (ok && kind == JOB_VIEWFINDER) {
      const int back = 1 - vf_front;
      dither(vf_buf[back]);
      vf_front = back;                           // the OLED's next frame shows the new picture
      vf_valid = true;
      vf_new = true;
    }
    if (ok && kind == JOB_PHOTO) { dither(photo_bits); photo_valid = true; }
    if (kind == JOB_PHOTO) photo_done = true;    // also on failure, so the booth goes on
    job_busy = false;
  }
}

// Queue a frame. Returns false (frame skipped) while the previous one is still decoding.
inline bool submit(const uint8_t *jpg, size_t len, JobKind kind, bool still) {
  if (job_busy || jpg == nullptr || len < 100) return false;
  if (job_task == nullptr) {
    xTaskCreatePinnedToCore(job_loop, "cam_decode", 6144, nullptr, 1, &job_task, 0);
    if (job_task == nullptr) return false;
  }
  if (len > job_cap) {
    if (job_buf != nullptr) heap_caps_free(job_buf);
    job_cap = len + 4096;
    job_buf = (uint8_t *) heap_caps_malloc(job_cap, MALLOC_CAP_SPIRAM);
    if (job_buf == nullptr) { job_cap = 0; return false; }
  }
  memcpy(job_buf, jpg, len);
  job_len = len;
  job_kind = kind;
  job_still = still;
  job_busy = true;
  xTaskNotifyGive(job_task);
  return true;
}

// ------------------------------------------------------------------ light meter
// The OV2640 auto-exposure picks a longer exposure and more gain in the dark.
// Brightness ~ 1 / (exposure * gain). Returned on a log scale, 0 (dark) .. ~100.
// Returns -1 if the camera is not running.
inline float light_level() {
  sensor_t *s = esp_camera_sensor_get();
  if (s == nullptr || s->get_reg == nullptr) return -1;
  // bank 1 (sensor) registers: 0x100 | reg
  const int aec_hi = s->get_reg(s, 0x145, 0x3F);   // AEC[15:10]
  const int aec_mid = s->get_reg(s, 0x110, 0xFF);  // AEC[9:2]
  const int aec_lo = s->get_reg(s, 0x104, 0x03);   // AEC[1:0]
  const int gain = s->get_reg(s, 0x100, 0xFF);     // AGC gain
  if (aec_hi < 0 || aec_mid < 0 || aec_lo < 0 || gain < 0) return -1;
  const float exposure = (float) ((aec_hi << 10) | (aec_mid << 2) | aec_lo) + 1.0f;
  // OV2640 gain = (bit7+1)(bit6+1)(bit5+1)(bit4+1)(1 + low nibble / 16)
  const float g = (1 + ((gain >> 7) & 1)) * (1 + ((gain >> 6) & 1)) * (1 + ((gain >> 5) & 1)) *
                  (1 + ((gain >> 4) & 1)) * (1.0f + (gain & 0x0F) / 16.0f);
  const float lvl = 100.0f - 10.0f * log2f(exposure * g);   // ~0 at max exposure x gain
  return lvl < 0 ? 0 : lvl;
}

// ------------------------------------------------------------------ motion
// Compressed JPEG size changes when the scene changes. Keep a slow average and
// return how far this frame is from it, in percent.
static float motion_avg = 0;
static float motion_score = 0;

inline float motion_update(size_t len) {
  if (len == 0) return motion_score;
  if (motion_avg <= 0) motion_avg = (float) len;
  const float diff = fabsf((float) len - motion_avg) * 100.0f / motion_avg;
  motion_avg = motion_avg * 0.9f + (float) len * 0.1f;       // adapts to slow light changes
  motion_score = motion_score * 0.5f + diff * 0.5f;          // smooth single-frame noise
  return motion_score;
}

// ------------------------------------------------------------------ lab buffers
// Game of Life: two 128x64 1-bit boards (the OLED layout), swapped every step
static uint8_t life_buf[2][VF_W * VF_H / 8];
static int life_front = 0;
// Light logger: the last 128 light levels (one OLED column each), oldest first
static float log_vals[VF_W];
static int log_count = 0;
inline void log_push(float v) {
  if (log_count < VF_W) { log_vals[log_count++] = v; return; }
  for (int i = 1; i < VF_W; i++) log_vals[i - 1] = log_vals[i];
  log_vals[VF_W - 1] = v;
}

// ------------------------------------------------------------------ tone
// Morse and max power drive the buzzer output directly, but every tune (rtttl)
// turns it off when it ends. tone() remembers the tone so the rtttl
// on_finished_playback trigger can put it back. hz = 0: off.
static float tone_hz = 0;
template <typename Out> inline void tone(Out *out, float hz) {
  tone_hz = hz;
  if (hz > 0) {
    out->update_frequency(hz);
    out->set_level(0.5f);
  } else {
    out->set_level(0.0f);
  }
}

// ------------------------------------------------------------------ robot eyes
// Two rounded eyes that blink, glance around and show a mood. Drawn fresh on
// every OLED frame; all animation is time based, so any frame rate works.
namespace eyes {

using esphome::Color;
using esphome::display::COLOR_OFF;
using esphome::display::COLOR_ON;
using esphome::display::Display;

enum Mood : int { NORMAL = 0, HAPPY, ANGRY, TIRED, SURPRISED, LOVE, SLEEPY, MOOD_COUNT };
static const char *const MOOD_NAMES[MOOD_COUNT] = {"Normal", "Happy", "Angry", "Tired",
                                                   "Surprised", "Love", "Sleepy"};

static float look_x = 0, look_y = 0;          // where the eyes point now, -1 .. 1
static float target_x = 0, target_y = 0;      // where they are going
static uint32_t next_glance = 0, next_blink = 0, blink_start = 0;
static bool wink = false;

inline uint32_t rnd(uint32_t lo, uint32_t hi) { return lo + esp_random() % (hi - lo); }
inline float frnd() { return (float) (esp_random() % 2001) / 1000.0f - 1.0f; }   // -1 .. 1

inline void rrect(Display &it, int x, int y, int w, int h, int r, Color c) {
  if (w <= 0 || h <= 0) return;
  if (r * 2 > h) r = h / 2;
  if (r * 2 > w) r = w / 2;
  if (r < 1) { it.filled_rectangle(x, y, w, h, c); return; }
  it.filled_rectangle(x + r, y, w - 2 * r, h, c);
  it.filled_rectangle(x, y + r, w, h - 2 * r, c);
  it.filled_circle(x + r, y + r, r, c);
  it.filled_circle(x + w - r - 1, y + r, r, c);
  it.filled_circle(x + r, y + h - r - 1, r, c);
  it.filled_circle(x + w - r - 1, y + h - r - 1, r, c);
}

inline void heart(Display &it, int cx, int cy, int s) {
  const int r = s / 4;
  it.filled_circle(cx - r, cy - r / 2, r);
  it.filled_circle(cx + r, cy - r / 2, r);
  it.filled_triangle(cx - 2 * r - 1, cy - r / 4, cx + 2 * r + 1, cy - r / 4, cx, cy + s / 2);
}

// 0 = open .. 1 = closed, for a blink that takes 220 ms
inline float blink_amount(uint32_t now) {
  const uint32_t t = now - blink_start;
  if (t >= 220) return 0;
  const float k = t / 220.0f;
  return k < 0.5f ? k * 2 : (1 - k) * 2;
}

// steer: true when the caller gives a direction (driving); otherwise the eyes
// glance around on their own.
inline void draw(Display &it, int mood, bool steer, float sx, float sy, uint32_t now) {
  const int W = it.get_width(), H = it.get_height();

  // ---- where to look
  if (steer) {
    target_x = sx; target_y = sy;
    next_glance = now + 1500;
  } else if ((int32_t) (now - next_glance) >= 0) {
    const bool centre = (esp_random() % 3) == 0;                // often look back at you
    target_x = centre ? 0 : frnd();
    target_y = centre ? 0 : frnd() * 0.6f;
    next_glance = now + (mood == SLEEPY ? rnd(3000, 6000) : rnd(800, 3500));
  }
  look_x += (target_x - look_x) * 0.45f;
  look_y += (target_y - look_y) * 0.45f;

  // ---- blinking (sleepy eyes stay shut, angry eyes blink less)
  if ((int32_t) (now - next_blink) >= 0) {
    blink_start = now;
    wink = mood == HAPPY && (esp_random() % 6) == 0;             // sometimes a wink
    const bool twice = (esp_random() % 5) == 0;
    next_blink = now + (twice ? 300 : rnd(mood == ANGRY ? 4000 : 1800, 6000));
  }
  const float blink = blink_amount(now);

  // ---- geometry
  int ew = W * 30 / 128, eh = H * 36 / 64, gap = W * 18 / 128;
  if (mood == SURPRISED) { ew += 6; eh += 6; }
  if (mood == ANGRY) eh -= H / 16;
  const int cx = W / 2 + (int) (look_x * W * 14 / 128);
  const int cy = H / 2 + (int) (look_y * H * 10 / 64);
  const int r = (mood == SURPRISED || mood == HAPPY) ? ew / 2 : ew / 4;

  if (mood == SLEEPY) {                                          // closed eyes + Zz
    for (int side = -1; side <= 1; side += 2) {
      const int x = cx + side * (gap / 2 + ew / 2) - ew / 2;
      it.filled_rectangle(x, cy + eh / 4, ew, 3);
    }
    const int z = (now / 600) % 3;                               // floating z's
    it.line(W - 26 + z * 2, 6 + z, W - 20 + z * 2, 6 + z);
    it.line(W - 20 + z * 2, 6 + z, W - 26 + z * 2, 12 + z);
    it.line(W - 26 + z * 2, 12 + z, W - 20 + z * 2, 12 + z);
    return;
  }

  for (int side = -1; side <= 1; side += 2) {                    // -1 = left eye, 1 = right eye
    const int ex = cx + side * (gap / 2 + ew / 2) - ew / 2;
    int h = eh;
    // when looking sideways the far eye gets a little smaller (perspective)
    h -= (int) (fabsf(look_x) * 4) * ((look_x > 0) == (side < 0) ? 1 : 0);
    float b = blink;
    if (wink && side == 1) b = 0;                                // wink: only the left eye closes
    h = (int) (h * (1.0f - 0.9f * b));
    if (h < 2) h = 2;
    const int ey = cy - h / 2;

    if (mood == LOVE) {
      heart(it, ex + ew / 2, cy, (int) ((ew + 8) * (1.0f - 0.6f * b)));
      continue;
    }
    rrect(it, ex, ey, ew, h, r, COLOR_ON);

    switch (mood) {
      case HAPPY:                                                // round cheek cuts the bottom: ^ ^
        it.filled_circle(ex + ew / 2, ey + h + ew / 4, ew * 3 / 4 + 2, COLOR_OFF);
        break;
      case ANGRY: {                                              // brows slanting down to the nose
        const int inner = side < 0 ? ex + ew : ex;
        const int outer = side < 0 ? ex - 1 : ex + ew + 1;
        it.filled_triangle(outer, ey - 1, inner, ey - 1, inner, ey + h / 2, COLOR_OFF);
        break;
      }
      case TIRED: {                                              // heavy lids, drooping outwards
        const int outer = side < 0 ? ex - 1 : ex + ew + 1;
        const int inner = side < 0 ? ex + ew + 1 : ex - 1;
        it.filled_rectangle(ex - 1, ey - 1, ew + 2, h * 2 / 5 + 1, COLOR_OFF);
        it.filled_triangle(outer, ey + h * 2 / 5, inner, ey + h * 2 / 5, outer, ey + h * 3 / 5, COLOR_OFF);
        break;
      }
      case SURPRISED:                                            // small pupil in a big round eye
        it.filled_circle(ex + ew / 2 + (int) (look_x * 3), ey + h / 2 + (int) (look_y * 3),
                         ew / 6, COLOR_OFF);
        break;
      default:
        break;
    }
  }
}

}  // namespace eyes

// ------------------------------------------------------------------ Wi-Fi treasure
// No scan (a scan while connected crashed the board: ESPHome uses scans for
// roaming). The hunter listens to every frame on its own channel (promiscuous
// mode, the connection carries on) and keeps the signal strength of the frames
// SENT by the treasure (802.11 address 2 = the sender), matched on the last 3
// bytes of its MAC = the last 6 characters of a robot's name. The treasure
// robot sends a tiny broadcast 4 times a second, so there is always something to hear.
namespace treasure {
static volatile uint8_t tgt[3] = {0, 0, 0};
static volatile int rssi_sum = 0, rssi_n = 0;
static volatile uint32_t frames = 0;
static bool listening = false;
static int sock = -1;
static void IRAM_ATTR on_frame(void *buf, wifi_promiscuous_pkt_type_t type) {
  const auto *pkt = (const wifi_promiscuous_pkt_t *) buf;
  if (pkt->rx_ctrl.sig_len < 16) return;
  const uint8_t *a2 = pkt->payload + 10;           // frame control 2, duration 2, address 1 (6)
  if (a2[3] != tgt[0] || a2[4] != tgt[1] || a2[5] != tgt[2]) return;
  rssi_sum += pkt->rx_ctrl.rssi;
  rssi_n++;
  frames++;
}
// "86384c", "3c:71:bf:86:38:4c", "esp32-cam-plugin-86384c": the last 6 hex digits
inline bool parse(const std::string &s, uint8_t out[3]) {
  std::string hex;
  for (char c : s) if (isxdigit((unsigned char) c)) hex += (char) tolower(c);
  if (hex.size() < 6) return false;
  hex = hex.substr(hex.size() - 6);
  for (int i = 0; i < 3; i++) out[i] = (uint8_t) strtol(hex.substr(i * 2, 2).c_str(), nullptr, 16);
  return true;
}
inline bool listen(const uint8_t t[3]) {
  tgt[0] = t[0]; tgt[1] = t[1]; tgt[2] = t[2];
  rssi_sum = 0; rssi_n = 0;
  if (listening) return true;
  wifi_promiscuous_filter_t f = {};
  f.filter_mask = WIFI_PROMIS_FILTER_MASK_DATA | WIFI_PROMIS_FILTER_MASK_MGMT;
  esp_wifi_set_promiscuous_filter(&f);
  esp_wifi_set_promiscuous_rx_cb(&on_frame);
  listening = esp_wifi_set_promiscuous(true) == ESP_OK;
  return listening;
}
// the average signal since the last call, 0 = nothing heard
inline int take_rssi() {
  const int n = rssi_n, sum = rssi_sum;
  rssi_n = 0; rssi_sum = 0;
  return n ? sum / n : 0;
}
inline void beacon() {                              // the treasure: "I am here"
  if (sock < 0) {
    sock = ::lwip_socket(AF_INET, SOCK_DGRAM, 0);
    if (sock < 0) return;
    int yes = 1;
    ::lwip_setsockopt(sock, SOL_SOCKET, SO_BROADCAST, &yes, sizeof(yes));
  }
  struct sockaddr_in to = {};
  to.sin_family = AF_INET;
  to.sin_port = htons(9);                          // the "discard" port: nobody answers
  to.sin_addr.s_addr = htonl(INADDR_BROADCAST);
  static const char msg[] = "treasure";
  ::lwip_sendto(sock, msg, sizeof(msg) - 1, 0, (struct sockaddr *) &to, sizeof(to));
}
inline void stop() {
  if (listening) { esp_wifi_set_promiscuous(false); listening = false; }
  if (sock >= 0) { ::lwip_close(sock); sock = -1; }
}
}  // namespace treasure

// ------------------------------------------------------------------ the guard dog's head
// A cartoon dog on the OLED: floppy ears, a big nose, eyes that glare when it
// barks. mouth = how open (0 shut .. 1 wide, the page passes the buzzer state);
// growl = teeth and frowning brows. Drawn for 128x64; a 128x32 OLED gets it
// half size.
namespace dog {
inline void draw(Display &it, float mouth, bool growl, uint32_t now) {
  const int W = it.get_width(), H = it.get_height();
  const float k = H / 64.0f;                                   // 1 on 128x64, 0.5 on 128x32
  const int shake = mouth > 0.2f ? ((now / 60) % 2 ? 2 : -2) : 0;   // barking shakes the head
  const int cx = W / 2 + shake;
  auto X = [&](float v) { return cx + (int) (v * k); };
  auto Y = [&](float v) { return (int) (v * k); };
  const float flap = mouth > 0.2f ? -6 : 0;                    // ears fly up with each bark
  // ears (behind the head)
  it.filled_triangle(X(-14), Y(10), X(-32), Y(6 + flap), X(-36), Y(42 + flap), COLOR_ON);
  it.filled_triangle(X(14), Y(10), X(32), Y(6 + flap), X(36), Y(42 + flap), COLOR_ON);
  // head and muzzle
  it.filled_circle(X(0), Y(30), (int) (22 * k), COLOR_ON);
  it.filled_circle(X(0), Y(44), (int) (14 * k), COLOR_ON);
  it.circle(X(0), Y(44), (int) (14 * k), COLOR_OFF);
  it.filled_circle(X(0), Y(30), (int) (21 * k), COLOR_ON);     // hides the muzzle ring's top
  // eyes: round and shiny, or narrowed with frowning brows
  const bool mad = growl || mouth > 0.2f;
  for (int sd = -1; sd <= 1; sd += 2) {
    const int ex = X(sd * 9), ey = Y(24);
    if (mad) {
      it.filled_rectangle(ex - (int) (4 * k), ey - (int) (1 * k), (int) (9 * k), (int) (4 * k) + 1, COLOR_OFF);
      it.line(ex - (int) (6 * k), ey - (int) ((sd < 0 ? 7 : 3) * k), ex + (int) (6 * k), ey - (int) ((sd < 0 ? 3 : 7) * k), COLOR_OFF);
      it.line(ex - (int) (6 * k), ey - (int) ((sd < 0 ? 8 : 4) * k), ex + (int) (6 * k), ey - (int) ((sd < 0 ? 4 : 8) * k), COLOR_OFF);
    } else {
      it.filled_circle(ex, ey, (int) (4 * k) + 1, COLOR_OFF);
      it.draw_pixel_at(ex + 1, ey - 1, COLOR_ON);              // a glint
    }
  }
  // nose
  it.filled_triangle(X(-7), Y(34), X(7), Y(34), X(0), Y(40), COLOR_OFF);
  // mouth
  if (mouth > 0.05f) {
    const int r = (int) ((3 + mouth * 6) * k) + 1;
    it.filled_circle(X(0), Y(48), r, COLOR_OFF);
    if (r > 4) it.filled_circle(X(0), Y(48) + r / 2, r / 2, COLOR_ON);   // the tongue
  } else if (growl) {                                         // teeth: a zigzag
    it.line(X(-9), Y(47), X(9), Y(47), COLOR_OFF);
    for (int t = -9; t < 9; t += 4) {
      it.line(X(t), Y(47), X(t + 2), Y(51), COLOR_OFF);
      it.line(X(t + 2), Y(51), X(t + 4), Y(47), COLOR_OFF);
    }
  } else {                                                    // a calm smile
    it.line(X(0), Y(40), X(0), Y(44), COLOR_OFF);
    it.line(X(0), Y(44), X(-6), Y(47), COLOR_OFF);
    it.line(X(0), Y(44), X(6), Y(47), COLOR_OFF);
  }
}
}  // namespace dog

}  // namespace demo
