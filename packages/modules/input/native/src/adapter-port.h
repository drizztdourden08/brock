/* @layer electron-main @kind native */
// One port of a GameCube adapter in PC mode. SDL adds a controller for every
// port of such an adapter, used or not, so the SDL thread reads the ports
// itself and opens a controller only while a pad is plugged in. A port with no
// pad reports exact rest values: every button up, both sticks at 0x80, both
// triggers at 0x00. The triggers of a real pad never rest at 0x00.
#pragma once

#include <SDL3/SDL.h>

#include <string>

struct AdapterPort {
  SDL_hid_device* handle = nullptr;
  std::string path;
  // Place among the ports that share one HID device. Always 0 on Windows,
  // where every port is a HID device of its own.
  int slot = 0;
  bool inUse = false;
  // When the port began to report rest values, 0 while a pad reports.
  Uint64 emptySince = 0;
};

// True for the adapters SDL serves in PC mode.
bool IsPcModeAdapter(Uint16 vendorId, Uint16 productId);

// Reads every waiting report of the port and updates it. A port turns used at
// the first report of a pad, and empty after a full second of rest values.
void ReadAdapterPort(AdapterPort& port);
