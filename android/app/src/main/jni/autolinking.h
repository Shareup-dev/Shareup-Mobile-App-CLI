// Autolinking header that forwards to React Native common types when
// codegen/autolinking artifacts are not present. This header should avoid
// duplicating core type definitions that are provided by React Native
// (e.g. JavaTurboModule). Instead, include the authoritative header(s).
#pragma once

#include <memory>
#include <string>
#include <ReactCommon/JavaTurboModule.h>

namespace facebook {
namespace react {

class TurboModule;
class CallInvoker;
class ComponentDescriptorProviderRegistry;

void autolinking_registerProviders(
  std::shared_ptr<const ComponentDescriptorProviderRegistry> registry);

std::shared_ptr<TurboModule> autolinking_cxxModuleProvider(
  const std::string &name,
  const std::shared_ptr<CallInvoker> &jsInvoker);

std::shared_ptr<TurboModule> autolinking_ModuleProvider(
  const std::string &name,
  const JavaTurboModule::InitParams &params);

} // namespace react
} // namespace facebook
