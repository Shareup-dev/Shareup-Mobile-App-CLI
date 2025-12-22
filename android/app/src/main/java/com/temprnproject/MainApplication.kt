package com.temprnproject

import android.app.Application
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeHost
import com.facebook.react.ReactPackage
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost

class MainApplication : Application(), ReactApplication {

  // Use a minimal default host and an empty package list when autolinking/codegen
  // artifacts are not generated in this environment. Add manual packages here
  // if a native module isn't available via autolinking.
  private val defaultHost: ReactHost by lazy {
    getDefaultReactHost(
      context = applicationContext,
      packageList = listOf<ReactPackage>(),
      isHermesEnabled = false,
      useDevSupport = true
    )
  }

  override val reactHost: ReactHost
    get() = defaultHost

  // Provide the legacy ReactNativeHost expected by some APIs.
  override val reactNativeHost: ReactNativeHost = object : ReactNativeHost(this) {
    override fun getUseDeveloperSupport(): Boolean = true
    override fun getPackages(): List<ReactPackage> = listOf<ReactPackage>()
    override fun getJSMainModuleName(): String = "index"
  }

  override fun onCreate() {
    super.onCreate()
  }
}
