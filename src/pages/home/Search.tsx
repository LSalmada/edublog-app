import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Colors } from '@/constants/colors';
type SearchProps = {
  onChange: (value: string) => void;
  value: string;
};

export function Search({ onChange, value }: SearchProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>⌕</Text>
      <TextInput
        accessibilityLabel="Buscar publicações"
        autoCapitalize="none"
        clearButtonMode="while-editing"
        onChangeText={onChange}
        placeholder="Buscar publicações"
        placeholderTextColor={Colors.app.body}
        style={styles.input}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: Colors.app.surface,
    borderWidth: 1,
    flexDirection: 'row',
    marginHorizontal: 24,
    marginTop: 24,
    paddingHorizontal: 14,
  },
  icon: { color: Colors.app.body, fontSize: 24, marginRight: 8 },
  input: { color: Colors.app.body, flex: 1, fontSize: 16, height: 52 },
});
