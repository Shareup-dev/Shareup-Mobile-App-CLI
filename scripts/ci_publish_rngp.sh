#!/usr/bin/env bash
set -euo pipefail

# Build the React Native Gradle Plugin subprojects and install required jars to mavenLocal
# This script is intended to run in CI after `npm ci` so `node_modules` is present.

ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
PLUGIN_DIR="$ROOT/node_modules/@react-native/gradle-plugin"
cd "$ROOT"
RN_VERSION=$(node -p "require('./node_modules/react-native/package.json').version")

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
${GRADLEW} :react-native-gradle-plugin:assemble :settings-plugin:assemble :shared:assemble --no-daemon

echo "Installing jars into mavenLocal (~/.m2)"
M2=~/.m2/repository/com/facebook/react
mkdir -p "$M2/shared/$RN_VERSION"
cp shared/build/libs/shared.jar "$M2/shared/$RN_VERSION/shared-$RN_VERSION.jar"
cat > "$M2/shared/$RN_VERSION/shared-$RN_VERSION.pom" <<POM
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.facebook.react</groupId>
  <artifactId>shared</artifactId>
  <version>$RN_VERSION</version>
  <packaging>jar</packaging>
  <dependencies>
    <dependency><groupId>com.google.code.gson</groupId><artifactId>gson</artifactId><version>2.8.9</version></dependency>
    <dependency><groupId>com.google.guava</groupId><artifactId>guava</artifactId><version>31.0.1-jre</version></dependency>
  </dependencies>
</project>
POM

mkdir -p "$M2/settings-plugin/$RN_VERSION"
cp settings-plugin/build/libs/settings-plugin.jar "$M2/settings-plugin/$RN_VERSION/settings-plugin-$RN_VERSION.jar"
cat > "$M2/settings-plugin/$RN_VERSION/settings-plugin-$RN_VERSION.pom" <<POM
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.facebook.react</groupId>
  <artifactId>settings-plugin</artifactId>
  <version>$RN_VERSION</version>
  <packaging>jar</packaging>
  <dependencies>
    <dependency>
      <groupId>com.facebook.react</groupId>
      <artifactId>shared</artifactId>
      <version>$RN_VERSION</version>
      <scope>compile</scope>
    </dependency>
    <dependency><groupId>com.google.code.gson</groupId><artifactId>gson</artifactId><version>2.8.9</version></dependency>
    <dependency><groupId>com.google.guava</groupId><artifactId>guava</artifactId><version>31.0.1-jre</version></dependency>
    <dependency><groupId>com.squareup</groupId><artifactId>javapoet</artifactId><version>1.13.0</version></dependency>
  </dependencies>
</project>
POM

mkdir -p "$M2/react-native-gradle-plugin/$RN_VERSION"
cp react-native-gradle-plugin/build/libs/react-native-gradle-plugin.jar "$M2/react-native-gradle-plugin/$RN_VERSION/react-native-gradle-plugin-$RN_VERSION.jar"
cat > "$M2/react-native-gradle-plugin/$RN_VERSION/react-native-gradle-plugin-$RN_VERSION.pom" <<POM
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>com.facebook.react</groupId>
  <artifactId>react-native-gradle-plugin</artifactId>
  <version>$RN_VERSION</version>
  <packaging>jar</packaging>
  <dependencies>
    <dependency>
      <groupId>com.facebook.react</groupId>
      <artifactId>shared</artifactId>
      <version>$RN_VERSION</version>
      <scope>compile</scope>
    </dependency>
    <dependency><groupId>com.google.code.gson</groupId><artifactId>gson</artifactId><version>2.8.9</version></dependency>
    <dependency><groupId>com.google.guava</groupId><artifactId>guava</artifactId><version>31.0.1-jre</version></dependency>
    <dependency><groupId>com.squareup</groupId><artifactId>javapoet</artifactId><version>1.13.0</version></dependency>
    <dependency><groupId>org.jetbrains.kotlin</groupId><artifactId>kotlin-gradle-plugin</artifactId><version>2.1.20</version></dependency>
    <dependency><groupId>com.android.tools.build</groupId><artifactId>gradle</artifactId><version>8.12.0</version></dependency>
  </dependencies>
</project>
POM

popd >/dev/null

echo "Done: plugin artifacts installed to mavenLocal"
