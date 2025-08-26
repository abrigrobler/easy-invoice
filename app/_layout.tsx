import theme from '@/theme/theme';
import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';

// NOTE: This is the old app.tsx file!

const RootLayout = () => {
  return (
    <PaperProvider theme={theme}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: 'Home',
          }}
        />
      </Stack>
    </PaperProvider>
  );
};

export default RootLayout;
