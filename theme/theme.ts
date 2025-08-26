import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

/**
 * @see https://github.com/callstack/react-native-paper/blob/main/src/styles/themes/v3/LightTheme.tsx
 * for fields that can be customised. We'll probably need some colour palates as well.
 *
 * Also https://callstack.github.io/react-native-paper/docs/guides/theming
 * for theming instructions
 **/

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: 'tomato',
    secondary: 'yellow',
  },
};

export default theme;
