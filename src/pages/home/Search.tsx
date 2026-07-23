import { StyleSheet, Text, TextInput, View } from 'react-native';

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
        placeholderTextColor="#84919e"
        style={styles.input}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#e0e5e1',
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    marginHorizontal: 24,
    marginTop: 24,
    paddingHorizontal: 14,
  },
  icon: { color: '#52615f', fontSize: 24, marginRight: 8, transform: [{ rotate: '-20deg' }] },
  input: { color: '#183d3a', flex: 1, fontSize: 16, height: 52 },
});
