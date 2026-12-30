/* @layer electron-main @kind native */
// Tells a used port of a GameCube adapter from an empty one, see adapter-port.h.
#include "adapter-port.h"

#include <algorithm>
#include <array>

namespace {

constexpr Uint16 kAdapterVendor = 0x0079;
constexpr std::array<Uint16, 3> kAdapterProducts = {0x1843, 0x1844, 0x1846};

// Older firmware puts the port number, from 1, before the state. Firmware 0x7
// and newer leaves it out.
constexpr int kNumberedReportSize = 10;
constexpr int kPlainReportSize = 9;

// Two button bytes, four stick axes, two triggers. The last byte of a report
// says nothing about the pad.
constexpr std::array<unsigned char, 8> kEmptyPort = {0x00, 0x00, 0x80, 0x80, 0x80, 0x80, 0x00, 0x00};

constexpr Uint64 kEmptyPortMs = 1000;

// Where the state starts, or null when the report is for another port.
const unsigned char* StateOf(const AdapterPort& port, const unsigned char* report, int size) {
  if (size == kPlainReportSize) {
    return port.slot == 0 ? report : nullptr;
  }
  if (size != kNumberedReportSize) {
    return nullptr;
  }
#ifndef SDL_PLATFORM_WIN32
  if (report[0] != port.slot + 1) {
    return nullptr;
  }
#endif
  return report + 1;
}

}  // namespace

bool IsPcModeAdapter(Uint16 vendorId, Uint16 productId) {
  return vendorId == kAdapterVendor &&
         std::find(kAdapterProducts.begin(), kAdapterProducts.end(), productId) != kAdapterProducts.end();
}

void ReadAdapterPort(AdapterPort& port) {
  std::array<unsigned char, 64> report{};
  int size = 0;
  while ((size = SDL_hid_read_timeout(port.handle, report.data(), report.size(), 0)) > 0) {
    const unsigned char* state = StateOf(port, report.data(), size);
    if (state == nullptr) {
      continue;
    }
    if (!std::equal(kEmptyPort.begin(), kEmptyPort.end(), state)) {
      port.inUse = true;
      port.emptySince = 0;
      continue;
    }
    const Uint64 now = SDL_GetTicks();
    if (port.emptySince == 0) {
      port.emptySince = now;
    }
    if (now - port.emptySince >= kEmptyPortMs) {
      port.inUse = false;
    }
  }
}
