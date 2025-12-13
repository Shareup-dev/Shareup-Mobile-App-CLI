/**
 * Migrated app entry — uses original App.js wiring where possible.
 * Note: This file assumes the project has React Native and peer deps installed.
 */
import {AppRegistry, Text, TextInput} from 'react-native';
import App from '../../App';
import {name as appName} from '../../app.json';

if (Text.defaultProps == null) {
	Text.defaultProps = {};
	Text.defaultProps.allowFontScaling = false;
}

if (TextInput.defaultProps == null) {
	TextInput.defaultProps = {};
	TextInput.defaultProps.allowFontScaling = false;
}

AppRegistry.registerComponent(appName, () => App);

