#!/usr/bin/env bash
# Build and run the PC tests for demo_logic.h (Turtle, Morse, JPEG size, modes).
# Needs a C++17 compiler (g++ or clang++); no ESP32, no ESPHome.
set -eu
cd "$(dirname "$0")"
CXX="${CXX:-$(command -v g++ || command -v clang++)}"
out="$(mktemp -d)/test_demo_logic"
"$CXX" -std=c++17 -Wall -Wextra -Wno-unused-variable -O1 -o "$out" test_demo_logic.cpp
"$out"
