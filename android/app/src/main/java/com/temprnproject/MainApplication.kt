package com.temprnproject

import android.app.Application
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactInstanceManager
import com.facebook.react.ReactNativeHost
import com.facebook.react.ReactPackage

class MainApplication : Application(), ReactApplication {

  // Provide the legacy ReactNativeHost expected by some APIs.
  override val reactNativeHost: ReactNativeHost = object : ReactNativeHost(this) {
    override fun getUseDeveloperSupport(): Boolean = BuildConfig.DEBUG
    override fun getPackages(): List<ReactPackage> = listOf<ReactPackage>()
    override fun getJSMainModuleName(): String = "index"
  }

  // Minimal ReactHost implementation delegating to the ReactNativeHost's
  // ReactInstanceManager. This avoids depending on `getDefaultReactHost`
  // signatures that can vary between React Native releases.
  override val reactHost: ReactHost
    get() = object : ReactHost {
      override fun getReactInstanceManager(): ReactInstanceManager {
        return reactNativeHost.reactInstanceManager
      }
    }

  override fun onCreate() {
    super.onCreate()
  }
}
