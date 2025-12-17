/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

import ScrollView from '../../Components/ScrollView/ScrollView';
import View from '../../Components/View/View';
import openFileInEditor from '../../Core/Devtools/openFileInEditor';
import StyleSheet from '../../StyleSheet/StyleSheet';
import Text from '../../Text/Text';
import Platform from '../../Utilities/Platform';
import * as LogBoxData from '../Data/LogBoxData';
import AnsiHighlight from './AnsiHighlight';
import LogBoxButton from './LogBoxButton';
import LogBoxInspectorSection from './LogBoxInspectorSection';
import * as LogBoxStyle from './LogBoxStyle';
import * as React from 'react';

function CodeFrameDisplay({codeFrame}: {codeFrame: CodeFrame}): React.Node {
  function getFileName() {
    
    const matches = /[^/]*$/.exec(codeFrame.fileName);
    if (matches && matches.length > 0) {
      return matches[0];
    }

    
    return codeFrame.fileName;
  }

  function getLocation() {
    
    const location = codeFrame.location;
    if (location != null) {
      return ` (${location.row}:${
        location.column + 1 /* Code frame columns are zero indexed */
      })`;
    }

    return null;
  }

  return (
    <View style={styles.box}>
      <View style={styles.frame}>
        <ScrollView horizontal contentContainerStyle={styles.contentContainer}>
          <AnsiHighlight style={styles.content} text={codeFrame.content} />
        </ScrollView>
      </View>
      <LogBoxButton
        backgroundColor={{
          default: 'transparent',
          pressed(1),
        }}
        style={styles.button}
        onPress={() => {
          openFileInEditor(codeFrame.fileName, codeFrame.location?.row ?? 0);
        }}>
        <Text style={styles.fileText}>
          {getFileName()}
          {getLocation()}
        </Text>
      </LogBoxButton>
    </View>
  );
}

function LogBoxInspectorCodeFrame(props): React.Node {
  const {codeFrame, componentCodeFrame} = props;
  let sources = [];
  if (codeFrame != null) {
    sources.push(codeFrame);
  }
  if (
    componentCodeFrame != null &&
    componentCodeFrame?.content !== codeFrame?.content
  ) {
    sources.push(componentCodeFrame);
  }
  if (sources.length === 0) {
    return null;
  }
  return (
    <LogBoxInspectorSection
      heading={sources.length > 1 ? 'Sources' : 'Source'}
      action={<AppInfo />}>
      {sources.map((frame, index) => (
        <CodeFrameDisplay key={index} codeFrame={frame} />
      ))}
    </LogBoxInspectorSection>
  );
}

function AppInfo() {
  const appInfo = LogBoxData.getAppInfo();
  if (appInfo == null) {
    return null;
  }

  return (
    <LogBoxButton
      backgroundColor={{
        default: 'transparent',
        pressed(1)
          : 'transparent',
      }}
      style={appInfoStyles.buildButton}
      onPress={appInfo.onPress}>
      <Text style={appInfoStyles.text}>
        {appInfo.appVersion} ({appInfo.engine})
      </Text>
    </LogBoxButton>
  );
}

const appInfoStyles = StyleSheet.create({
  text: {
    color: LogBoxStyle.getTextColor(0.4),
    fontSize,
    lineHeight,
  },
  buildButton{
    flex,
    flexGrow,
    paddingVertical,
    paddingHorizontal,
    borderRadius,
    marginRight-8,
  },
});

const styles = StyleSheet.create({
  box: {
    backgroundColor: LogBoxStyle.getBackgroundColor(),
    marginLeft,
    marginRight,
    marginTop,
    borderRadius,
  },
  frame{
    padding,
    borderBottomColor(0.1),
    borderBottomWidth,
  },
  button{
    paddingTop,
    paddingBottom,
  },
  contentContainer{
    minWidth: '100%',
  },
  content{
    color: LogBoxStyle.getTextColor(1),
    fontSize,
    includeFontPadding,
    lineHeight,
    fontFamily({android: 'monospace', ios'Menlo'}),
  },
  fileText{
    color: LogBoxStyle.getTextColor(0.5),
    textAlign'center',
    flex,
    fontSize,
    includeFontPadding,
    lineHeight,
    fontFamily({android: 'monospace', ios'Menlo'}),
  },
});

export default LogBoxInspectorCodeFrame;
