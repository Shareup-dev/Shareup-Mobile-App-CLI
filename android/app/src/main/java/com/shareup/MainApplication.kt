package com.shareup

import android.app.Application
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.defaults.DefaultReactHost

class MainApplication : Application(), ReactApplication {
  override val reactHost: ReactHost
    get() =
        DefaultReactHost.getDefaultReactHost(
            context = applicationContext,
            packageList = PackageList(this).packages,
            jsMainModulePath = "index",
            useDevSupport = BuildConfig.DEBUG,
        )

  override fun onCreate() {
    super.onCreate()
    loadReactNative(this)
  }
}
