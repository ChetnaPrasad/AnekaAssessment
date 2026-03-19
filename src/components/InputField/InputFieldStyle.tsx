import { StyleSheet } from "react-native";
import { COLORS } from "../../commonStyle/colors";

export const InputFieldStyles = StyleSheet.create({

  container: {
    width: '100%',
    marginBottom: 14,
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBg,
    borderRadius: 14,
    paddingHorizontal: 12,
  },

  input: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 14,
    color: COLORS.textPrimary,
  },

  leftIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
    resizeMode: 'contain',
  },

  eyeIcon: {
    width: 20,
    height: 20,
    tintColor: '#999',
  },
});