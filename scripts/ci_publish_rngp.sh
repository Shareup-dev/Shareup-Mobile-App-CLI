#!/usr/bin/env bash
set -euo pipefail

# Build the React Native Gradle Plugin subprojects and install required jars to mavenLocal
# This script is intended to run in CI after `npm ci` so `node_modules` is present.

ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
PLUGIN_DIR="$ROOT/node_modules/@react-native/gradle-plugin"

if [ ! -d "$PLUGIN_DIR" ]; then
  echo "ERROR: expected $PLUGIN_DIR to exist. Run npm ci first." >&2
  exit 2
fi

echo "Building react-native gradle plugin jars..."
pushd "$PLUGIN_DIR" >/dev/null

# Use bundled gradle wrapper if present; fallback to system gradle
if [ -x "./gradlew" ]; then
  GRADLEW=./gradlew
else
  GRADLEW=gradle
fi

# Build plugin jars (react-native-gradle-plugin, settings-plugin, shared)
${GRADLEW} :react-native-gradle-plugin:build :settings-plugin:build :shared:build --no-daemon

echo "Installing jars into mavenLocal (~/.m2)"
M2=~/.m2/repository/com/facebook/react
mkdir -p "$M2/shared/0.82.1"
cp shared/build/libs/shared.jar "$M2/shared/0.82.1/shared-0.82.1.jar"
cat > "$M2/shared/0.82.1/shared-0.82.1.pom" <<POM
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.facebook.react</groupId>
  <artifactId>shared</artifactId>
  <version>0.82.1</version>
  <packaging>jar</packaging>
</project>
POM

mkdir -p "$M2/settings-plugin/0.82.1"
cp settings-plugin/build/libs/settings-plugin.jar "$M2/settings-plugin/0.82.1/settings-plugin-0.82.1.jar"
cat > "$M2/settings-plugin/0.82.1/settings-plugin-0.82.1.pom" <<POM
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.facebook.react</groupId>
  <artifactId>settings-plugin</artifactId>
  <version>0.82.1</version>
  <packaging>jar</packaging>
  <dependencies>
    <dependency>
      <groupId>com.facebook.react</groupId>
      <artifactId>shared</artifactId>
      <version>0.82.1</version>
      <scope>compile</scope>
    </dependency>
  </dependencies>
</project>
POM

mkdir -p "$M2/react-native-gradle-plugin/0.82.1"
cp react-native-gradle-plugin/build/libs/react-native-gradle-plugin.jar "$M2/react-native-gradle-plugin/0.82.1/react-native-gradle-plugin-0.82.1.jar"
cat > "$M2/react-native-gradle-plugin/0.82.1/react-native-gradle-plugin-0.82.1.pom" <<POM
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.facebook.react</groupId>
  <artifactId>react-native-gradle-plugin</artifactId>
  <version>0.82.1</version>
  <packaging>jar</packaging>
  <dependencies>
    <dependency>
      <groupId>com.facebook.react</groupId>
      <artifactId>shared</artifactId>
      <version>0.82.1</version>
      <scope>compile</scope>
    </dependency>
  </dependencies>
</project>
POM

popd >/dev/null

echo "Done: plugin artifacts installed to mavenLocal"
