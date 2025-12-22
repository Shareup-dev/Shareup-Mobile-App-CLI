/* Minimal OnLoad.cpp for environments without autolinking/codegen.
 * This file is intended as a lightweight replacement of the default
 * react-native OnLoad.cpp used when autolinking artifacts are unavailable.
 */

#include <DefaultComponentsRegistry.h>
#include <DefaultTurboModuleManagerDelegate.h>
#include <FBReactNativeSpec.h>
#include <fbjni/fbjni.h>
#include <react/renderer/componentregistry/ComponentDescriptorProviderRegistry.h>

#ifdef REACT_NATIVE_APP_COMPONENT_DESCRIPTORS_HEADER
#include REACT_NATIVE_APP_COMPONENT_DESCRIPTORS_HEADER
#endif

namespace facebook::react {

void registerComponents(
    std::shared_ptr<const ComponentDescriptorProviderRegistry> /*registry*/) {
  // Intentionally empty: no autolinked/fabric component providers in this
  // CI/dev environment. If codegen headers are available they will be
  // included via REACT_NATIVE_APP_COMPONENT_REGISTRATION macro at build time.
}

std::shared_ptr<TurboModule> cxxModuleProvider(
    const std::string & /*name*/,
    const std::shared_ptr<CallInvoker> & /*jsInvoker*/) {
  // No C++ TurboModules provided via autolinking in this fallback.
  return nullptr;
}

std::shared_ptr<TurboModule> javaModuleProvider(
    const std::string & /*name*/,
    const JavaTurboModule::InitParams & /*params*/) {
  // No Java TurboModules provided via autolinking in this fallback.
  return nullptr;
}

} // namespace facebook::react

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return facebook::jni::initialize(vm, [] {
    facebook::react::DefaultTurboModuleManagerDelegate::cxxModuleProvider =
        &facebook::react::cxxModuleProvider;
    facebook::react::DefaultTurboModuleManagerDelegate::javaModuleProvider =
        &facebook::react::javaModuleProvider;
    facebook::react::DefaultComponentsRegistry::
        registerComponentDescriptorsFromEntryPoint =
            &facebook::react::registerComponents;
  });
}
