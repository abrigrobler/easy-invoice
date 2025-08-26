import type { ComponentType } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { Surface, Text } from 'react-native-paper';

const LargeIconButton = ({
  onPress,
  Icon,
  iconProps,
  label,
}: {
  onPress?: () => void;
  Icon?: ComponentType<any>;
  iconProps?: {
    size: number;
    color: string;
    name: string;
  };
  label?: string;
}) => {
  return (
    <Pressable onPress={onPress}>
      <Surface style={styles.surface} elevation={1}>
        {Icon ? <Icon {...iconProps} /> : null}
        <Text>{label}</Text>
      </Surface>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  surface: {
    padding: 8,
    height: 200,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});

export default LargeIconButton;
