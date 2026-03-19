import { StyleSheet } from "react-native";
import { wp } from "../../../utils/responsive";
import { COLORS } from "../../../commonStyle/colors";

export const ButtonStyles =  StyleSheet.create({
  button: {
    width: wp(90),
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});