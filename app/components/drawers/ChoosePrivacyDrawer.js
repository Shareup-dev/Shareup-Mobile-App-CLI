import React from 'react';
import {View, StyleSheet} from 'react-native';
import {RadioButton, Text} from 'react-native-paper';

import DownModal from './DownModal';
import {Header, HeaderCloseIcon, HeaderButton, HeaderTitle} from '../headers';
import colors from '../../config/colors';
import Icon from '../Icon';

export default function ChoosePrivacyDrawer({
  options,
  isVisible,
  setIsVisible,
  title,
  setPrivacy,
}) {
  const [value, setValue] = React.useState('first');

  const handleCancel = () => {
    setIsVisible(!isVisible);
  };

  const handleAddGroup = () => {
    setIsVisible(!isVisible);
  };

  return (
    <DownModal isVisible={isVisible} setIsVisible={setIsVisible}>
      <Header
        left={
          <HeaderCloseIcon
            onPress={handleCancel}
            backgroundColor={colors.white}
          />
        }
  middle={<HeaderTitle><Text>Group Privacy</Text></HeaderTitle>}
        backgroundColor={colors.white}
        right={
          <HeaderButton onPress={handleAddGroup} title="Done" isActive={true} />
        }
      />

      <RadioButton.Group
        onValueChange={newValue => {
          setValue(newValue);
          setPrivacy(newValue);
        }}
        value={value}>
        <View style={styles.radioGroupWrapper}>
          <View style={styles.radioButtonItemWrapper}>
            <Icon
              name="globe"
              type="Entypo"
              backgroundSizeRatio={1}
              size={20}
            />
            <RadioButton.Item
              value={false}
              label="Public"
              color={colors.iondigoDye}
              style={styles.radioButtonItem}
              labelStyle={styles.RadioLabelStyle}
            />
            <Text style={styles.radioButtonDescription}>
              Anyone on or off ShareUpTime
            </Text>
          </View>
          <View style={styles.separator} />
          <View style={styles.radioButtonItemWrapper}>
            <Icon
              name="user-alt"
              type="FontAwesome5"
              backgroundSizeRatio={1}
              size={20}
            />
            <RadioButton.Item
              value={true}
              label="Private"
              color={colors.iondigoDye}
              style={styles.radioButtonItem}
              labelStyle={styles.RadioLabelStyle}
            />
            <Text style={styles.radioButtonDescription}>
              Only members can see who&apos;s in the group
            </Text>
          </View>
        </View>
      </RadioButton.Group>
    </DownModal>
  );
}

const styles = StyleSheet.create({
  RadioLabelStyle: {
    width: '90%',
  },
  radioButtonDescription: {
    color: colors.mediumGray,
    left: '10%',
    position: 'absolute',
    top: '65%',
  },
  radioButtonItem: {
    flexDirection: 'row',
    height: 70,
  },
  radioButtonItemWrapper: {
    alignItems: 'center',
    flexDirection: 'row',
    marginHorizontal: 20,
  },
  radioButtonText: {
    width: '90%',
  },
  radioGroupWrapper: {
    paddingBottom: 20,
  },
  separator: {
    alignSelf: 'center',
    backgroundColor: colors.lighterGray,
    height: 2,
    marginVertical: 10,
    width: '90%',
  },
});
