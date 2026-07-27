import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/colors';
import { stripMarkdown } from '@/lib/markdown';
import type { RootStackParamList } from '@/navigation/types';
import type { Post } from '@/types/post';

type PostCardProps = {
  post: Post;
};

function formatPostDate(date: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
    .format(new Date(date))
    .replace('.', '');
}

export function PostCard({ post }: PostCardProps) {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => navigation.navigate('PostDetails', { id: String(post.id) })}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.topRow}>
        <Text style={styles.author}>{post.author}</Text>
        <Text style={styles.date}>{formatPostDate(post.createdAt)}</Text>
      </View>
      <Text style={styles.title}>{post.title}</Text>
      <Text numberOfLines={3} style={styles.description}>
        {stripMarkdown(post.content)}
      </Text>
      <Text style={styles.readMore}>→  Ler mais</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.app.surface,
    marginBottom: 12,
    padding: 18,
  },
  pressed: { opacity: 0.72 },
  topRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  author: { color: Colors.app.author, fontSize: 13, fontWeight: '700' },
  date: { color: Colors.app.body, fontSize: 12 },
  title: {
    color: Colors.app.heading,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.35,
    lineHeight: 25,
    marginTop: 11,
  },
  description: { color: Colors.app.body, fontSize: 14, lineHeight: 21, marginTop: 8 },
  readMore: {
    color: Colors.app.actionText,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 15,
    borderBottomWidth: 1,
    backgroundColor: Colors.app.action,
    paddingBottom: 10,
    paddingTop: 10,
    width: '30%',
    paddingLeft: 10,
  },
});
