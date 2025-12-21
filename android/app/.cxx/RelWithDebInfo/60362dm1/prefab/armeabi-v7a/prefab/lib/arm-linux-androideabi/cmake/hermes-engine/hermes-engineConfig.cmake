if(NOT TARGET hermes-engine::hermesvm)
add_library(hermes-engine::hermesvm SHARED IMPORTED)
set_target_properties(hermes-engine::hermesvm PROPERTIES
    IMPORTED_LOCATION "/home/codespace/.gradle/caches/8.13/transforms/7c88328beb9fdf59a9cd4ff4a08ca9d7/transformed/hermes-android-0.82.1-release/prefab/modules/hermesvm/libs/android.armeabi-v7a/libhermesvm.so"
    INTERFACE_INCLUDE_DIRECTORIES "/home/codespace/.gradle/caches/8.13/transforms/7c88328beb9fdf59a9cd4ff4a08ca9d7/transformed/hermes-android-0.82.1-release/prefab/modules/hermesvm/include"
    INTERFACE_LINK_LIBRARIES ""
)
endif()

