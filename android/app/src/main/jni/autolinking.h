// Minimal autolinking shim to satisfy native includes in environments
// where codegen/autolinking artifacts are not generated.
#pragma once

// Provide minimal declarations used by RN native code that includes <autolinking.h>
extern "C" {
  void autolinking_noop();
}
// Persistent autolinking shim placed in app/src to survive gradle clean.
#pragma once

#include <memory>
#include <string>

namespace facebook {
namespace react {

class TurboModule;
class CallInvoker;

struct JavaTurboModule {
  struct InitParams;
};

class ComponentDescriptorProviderRegistry;

void autolinking_registerProviders(
    std::shared_ptr<const ComponentDescriptorProviderRegistry>);

std::shared_ptr<TurboModule> autolinking_cxxModuleProvider(
    const std::string &name,
    const std::shared_ptr<CallInvoker> &jsInvoker);

std::shared_ptr<TurboModule> autolinking_ModuleProvider(
    const std::string &name,
    const JavaTurboModule::InitParams &params);

} // namespace react
} // namespace facebook
