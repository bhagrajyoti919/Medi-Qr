import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';

const InputField: React.FC<TextInputProps> = (props) => {
  return <TextInput style={styles.input} {...props} />;
};

const styles = StyleSheet.create({
  input: { borderColor: '#ccc', borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10 },
});

export default InputField;
