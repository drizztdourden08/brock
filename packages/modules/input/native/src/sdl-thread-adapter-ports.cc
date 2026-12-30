/* @layer electron-main @kind native */
// Holds back the empty ports of a GameCube adapter. A port SDL adds is watched
// here in place of being opened. It is opened through the normal path once a
// pad reports from it, and closed through the normal path once the pad is gone,
// so the rest of the addon sees a plain connect and disconnect.
#include "sdl-thread.h"

#include <algorithm>
#include <utility>

// False when `id` is no adapter port, or when the port cannot be read next to
// SDL. The caller then opens the joystick at once, as for any other device.
bool SdlThread::WatchAdapterPort(SDL_JoystickID id) {
  if (!IsPcModeAdapter(SDL_GetJoystickVendorForID(id), SDL_GetJoystickProductForID(id))) {
    return false;
  }
  const char* path = SDL_GetJoystickPathForID(id);
  if (path == nullptr) {
    return false;
  }

  AdapterPort port;
  port.path = path;
  port.handle = SDL_hid_open_path(path);
  if (port.handle == nullptr) {
    return false;
  }
  port.slot = static_cast<int>(std::count_if(
      adapterPorts_.begin(), adapterPorts_.end(),
      [&port](const auto& entry) { return entry.second.path == port.path; }));
  adapterPorts_[id] = std::move(port);
  PublishAdapterPaths();
  EmitListing();
  return true;
}

void SdlThread::UnwatchAdapterPort(SDL_JoystickID id) {
  auto it = adapterPorts_.find(id);
  if (it == adapterPorts_.end()) {
    return;
  }
  SDL_hid_close(it->second.handle);
  adapterPorts_.erase(it);
  PublishAdapterPaths();
  EmitListing();
}

void SdlThread::UnwatchAdapterPorts() {
  for (auto& [id, port] : adapterPorts_) {
    (void)id;
    SDL_hid_close(port.handle);
  }
  adapterPorts_.clear();
  PublishAdapterPaths();
}

// Non-blocking, called once per Run() tick.
void SdlThread::PollAdapterPorts() {
  for (auto& [id, port] : adapterPorts_) {
    const bool wasInUse = port.inUse;
    ReadAdapterPort(port);
    if (port.inUse == wasInUse) {
      continue;
    }
    if (port.inUse) {
      OpenJoystick(id);
      if (SDL_IsGamepad(id)) {
        OpenGamepad(id);
      }
    } else {
      CloseGamepad(id);
      CloseJoystick(id);
    }
  }
}

// EnumerateHid runs on the JS thread and marks these paths, so an adapter with
// no pad in it is not listed as a controller that another program holds.
void SdlThread::PublishAdapterPaths() {
  std::unordered_set<std::string> paths;
  for (const auto& [id, port] : adapterPorts_) {
    (void)id;
    paths.insert(port.path);
  }
  std::lock_guard<std::mutex> lock(adapterPathsMutex_);
  adapterPaths_ = std::move(paths);
}

void SdlThread::EmitListing() {
  auto* event = new GamepadEvent();
  event->kind = GamepadEvent::Kind::kListing;
  Emit(event);
}

bool SdlThread::IsWatchedAdapterPath(const std::string& path) {
  std::lock_guard<std::mutex> lock(adapterPathsMutex_);
  return adapterPaths_.count(path) != 0;
}
