// Minimal autolinking implementation shim
#include "autolinking.h"

extern "C" {
  void autolinking_noop() {}
}
// Persistent autolinking shim implementation placed in app/src so it's available
// for native builds even after `gradle clean`.
#include "autolinking.h"

namespace facebook {
namespace react {

void autolinking_registerProviders(
    std::shared_ptr<const ComponentDescriptorProviderRegistry>) {
  // no-op
}

std::shared_ptr<TurboModule> autolinking_cxxModuleProvider(
    const std::string &,
    const std::shared_ptr<CallInvoker> &) {
  return std::shared_ptr<TurboModule>();
}

std::shared_ptr<TurboModule> autolinking_ModuleProvider(
    const std::string &,
    const JavaTurboModule::InitParams &) {
  return std::shared_ptr<TurboModule>();
}

} // namespace react
} // namespace facebook
