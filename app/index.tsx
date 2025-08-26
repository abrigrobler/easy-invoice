import LargeIconButton from '@/components/large-button';
import AntDesign from '@expo/vector-icons/AntDesign';
import { StyleSheet, View } from 'react-native';

const Index = () => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.buttonContainer}>
        <View style={styles.buttonSubContainer}>
          <LargeIconButton
            onPress={() => console.log('pressed')}
            Icon={AntDesign}
            iconProps={{
              name: 'addfile',
              size: 24,
              color: 'black',
            }}
            label="Create new invoice"
          />
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <View style={styles.buttonSubContainer}>
          <LargeIconButton
            onPress={() => console.log('pressed')}
            Icon={AntDesign}
            iconProps={{
              name: 'profile',
              size: 24,
              color: 'black',
            }}
            label="My Invoices"
          />
        </View>
        <View style={styles.buttonSubContainer}>
          <LargeIconButton
            onPress={() => console.log('pressed')}
            Icon={AntDesign}
            iconProps={{
              name: 'user',
              size: 24,
              color: 'black',
            }}
            label="Update my details"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    padding: 20,
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 20, // Even spacing between buttons in a row
  },
  buttonSubContainer: {
    flex: 1,
  },
});

export default Index;
