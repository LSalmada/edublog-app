import { Pressable, StyleSheet, Text, View } from 'react-native';

import { stripMarkdown } from '@/lib/markdown';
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
  return (
    <Pressable accessibilityRole="button" style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.topRow}>
        <Text style={styles.author}>{post.author}</Text>
        <Text style={styles.date}>{formatPostDate(post.createdAt)}</Text>
      </View>
      <Text style={styles.title}>{post.title}</Text>
      <Text numberOfLines={3} style={styles.description}>
        {stripMarkdown(post.content)}
      </Text>
      <Text style={styles.readMore}>Ler publicação  →</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderColor: '#e7ebe7',
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 12,
    padding: 18,
  },
  pressed: { opacity: 0.72 },
  topRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  author: { color: '#1b746e', fontSize: 13, fontWeight: '700' },
  date: { color: '#84919e', fontSize: 12 },
  title: {
    color: '#193b38',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.35,
    lineHeight: 25,
    marginTop: 11,
  },
  description: { color: '#5e6d6a', fontSize: 14, lineHeight: 21, marginTop: 8 },
  readMore: { color: '#1b746e', fontSize: 13, fontWeight: '800', marginTop: 15 },
});
