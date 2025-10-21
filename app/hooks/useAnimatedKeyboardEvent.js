import { useEffect, useRef, useCallback } from "react";
import { Animated, Keyboard, Platform, PixelRatio } from "react-native";

const DURATION_TIME = 200;

export default function useAnimatedKeyboardEvent(initialValue, finalValue) {
  const currentValue = useRef(new Animated.Value(initialValue));

  const keyboardWillShow = useCallback(() => {
    if (PixelRatio.get() < 2.5) {
      Animated.timing(currentValue.current, {
        duration: DURATION_TIME,
        toValue: finalValue,
        useNativeDriver: false,
      }).start();
    }
  }, [finalValue]);

  const keyboardWillHide = useCallback(() => {
    if (PixelRatio.get() < 2.5) {
      Animated.timing(currentValue.current, {
        duration: DURATION_TIME,
        toValue: initialValue,
        useNativeDriver: false,
      }).start();
    }
  }, [initialValue]);

  useEffect(() => {
    const keyboardWillShowSub = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      keyboardWillShow
    );
    const keyboardWillHideSub = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      keyboardWillHide
    );
    return () => {
      keyboardWillShowSub.remove();
      keyboardWillHideSub.remove();
    };
  }, [keyboardWillShow, keyboardWillHide]);

  return { currentValue: currentValue.current };
}
