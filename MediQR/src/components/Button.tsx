import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';

type Props = { title: string; onPress: () => void; style?: ViewStyle };

const Button: React.FC<Props> = ({ title, onPress, style }) => (
  <TouchableOpacity style={[styles.btn, style]} onPress={onPress}>
    <Text style={styles.text}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  btn: { backgroundColor: '#0045c7', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 8 },
  text: { color: '#fff', fontWeight: '600', textAlign: 'center' },
});

export default Button;
