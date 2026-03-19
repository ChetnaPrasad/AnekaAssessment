
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const guidelineBaseWidth = 375;
const guidelineBaseHeight = 812;

export const wp = (percent: number) => {
  return (width * percent) / 100;
};

export const hp = (percent: number) => {
  return (height * percent) / 100;
};

export const scale = (size: number) => {
  return (width / guidelineBaseWidth) * size;
};


export const verticalScale = (size: number) => {
  return (height / guidelineBaseHeight) * size;
};


export const moderateScale = (size: number, factor = 0.5) => {
  return size + (scale(size) - size) * factor;
};