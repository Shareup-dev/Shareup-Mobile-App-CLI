/* eslint-disable no-unused-vars */
import React, {useState} from 'react';
import * as Yup from 'yup';
import {ErrorMessage, Form, FormField, SubmitButton} from '../components/forms';
import Toast from 'react-native-toast-message';

import {StyleSheet, TouchableOpacity, View} from 'react-native';
import Text from '../components/Text';
import { authService as AuthService } from '../services';
import Icon from '../components/Icon';
import FormRadio from '../components/forms/FormRadio';

import settings from '../config/settings';
import useIsReachable from '../hooks/useIsReachable';
import RegistrationContainer from '../components/forms/RegistrationContainer';

import routes from '../navigation/routes';

const SignupStepTwo = ({navigation, route}) => {
  const prevStepValues = route?.params;

  const [agreed, setagreed] = useState(false);
  // verified flag reserved for future verification flow (intentionally unused)
  // eslint-disable-next-line no-unused-vars
  const [verified, _setVerified] = useState(false);
  const [registerFailed, setRegisterFailed] = useState(false);
  const [registerError, setRegisterError] = useState('');
  const [loading, setLoading] = useState(false);

  const {isReachable, checkIfReachable} = useIsReachable();
  const strongRegex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})");
  const validationSchema = Yup.object().shape({
    
    gender: Yup.string().required(),
    password: Yup.string().required().matches(strongRegex,'password must contain minimum 8 characters,including upper case lower case number and special character').label('Password'),
    confirmPassword: Yup.string()
      .required()
      .label('Re-Enter Password')
      .when('password', {
        is: val => (val && val.length > 0 ? true : false),
        then: Yup.string().oneOf(
          [Yup.ref('password')],
          'Password not matched.',
        ),
      }),
  });

  const handleSubmit = async values => {
    if (!agreed) {
      Toast.show({
        position: 'bottom',
        visibilityTime: 5000,
        type: 'error',
        text1: 'Error',
        text2: 'Please agree to the terms 👋',
      });
      return;
    }
    setLoading(true);
    const isReachable = await checkIfReachable(settings.apiUrl);

    if (isReachable === false) {
      setLoading(false);
      setRegisterError("Can't reach server please try later");
      return setRegisterFailed(true);
    }

    const userCompleteData = {...prevStepValues, ...values};

    AuthService.signup(userCompleteData)
      .then(async res => {
        const {jwt, username} = res.data;
        navigation.navigate(routes.SIGNUP_VERIFICATION, {
          jwt,
          username,
        });
      })
      .catch(e =>
        Toast.show({
          position: 'bottom',
          visibilityTime: 5000,
          type: 'error',
          text1: 'Error',
          text2: 'Error while signup.',
        }),
      )
      .finally(() => setLoading(false));
  };

  return (
    <>
      <RegistrationContainer>
        <View style={styles.registerError}>
          <ErrorMessage error={registerError} visible={registerFailed} />
        </View>

        <Form
          initialValues={{
            password: '',
            confirmPassword: '',
            gender: '',
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}>
          <FormRadio
            name="gender"
            style={[styles.formField, styles.formRadio]}
          />

          <FormField
            autoCorrect={false}
            name="password"
            placeholder="Password"
            secureTextEntry
            textContentType="password" // Only for ios
            style={styles.formField}
          />

          <FormField
            autoCorrect={false}
            name="confirmPassword"
            placeholder="Re-Enter Password"
            secureTextEntry
            textContentType="password" // Only for ios
            style={styles.formField}
          />
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <TouchableOpacity
              style={styles.agree}
              onPress={() => setagreed(!agreed)}>
              <Icon
                name={agreed ? 'check-box' : 'check-box-outline-blank'}
                type={'MaterialIcons'}
                size={30}
                backgroundSizeRatio={0.9}
                style={styles.checkIcon}
              />
            </TouchableOpacity>
            <Text style={{marginLeft: 10}}>
              {'Agree to terms & conditions'}
            </Text>
          </View>

          <SubmitButton
            disabled={loading}
            title="Register"
            style={styles.submitButton}
          />
        </Form>
      </RegistrationContainer>
    </>
  );
};

const styles = StyleSheet.create({
  agree: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  formField: {
    marginBottom: 5,
    width: '90%',
  },

  formRadio: {
    marginBottom: 20,
  },
  registerError: {
    alignItems: 'center',
  },
  submitButton: {
    alignSelf: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    width: '60%',
  },
});
export default SignupStepTwo;
