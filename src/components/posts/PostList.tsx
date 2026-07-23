import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';

import type { Post } from '@/types/post';

import { PostCard } from './PostCard';

type PostListProps = {
  error: string | null;
  isSearching: boolean;
  loading: boolean;
  onRefresh: () => void;
  posts: Post[];
};

export function PostList({ error, isSearching, loading, onRefresh, posts }: PostListProps) {
  const emptyState = loading ? (
    <View style={styles.emptyState}>
      <ActivityIndicator color="#1b746e" size="large" />
      <Text style={styles.emptyText}>Carregando publicações…</Text>
    </View>
  ) : error ? (
    <View style={styles.emptyState}>
      <Text style={styles.emptyTitle}>Algo deu errado</Text>
      <Text style={styles.emptyText}>{error}</Text>
      <Pressable onPress={onRefresh} style={styles.retryButton}>
        <Text style={styles.retryText}>Tentar novamente</Text>
      </Pressable>
    </View>
  ) : (
    <View style={styles.emptyState}>
      <Text style={styles.emptyTitle}>Nenhuma publicação encontrada</Text>
      <Text style={styles.emptyText}>Tente buscar por outro tema ou palavra-chave.</Text>
    </View>
  );

  return (
    <FlatList
      contentContainerStyle={styles.content}
      data={posts}
      keyExtractor={(post) => String(post.id)}
      keyboardShouldPersistTaps="handled"
      ListEmptyComponent={emptyState}
      ListHeaderComponent={<Text style={styles.heading}>{isSearching ? 'Resultados da busca' : 'Publicações recentes'}</Text>}
      refreshControl={<RefreshControl onRefresh={onRefresh} refreshing={loading && posts.length > 0} tintColor="#1b746e" />}
      renderItem={({ item }) => <PostCard post={item} />}
    />
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 36, paddingHorizontal: 24, paddingTop: 28 },
  heading: { color: '#263f3c', fontSize: 17, fontWeight: '700', marginBottom: 14 },
  emptyState: { alignItems: 'center', paddingHorizontal: 30, paddingTop: 46 },
  emptyTitle: { color: '#263f3c', fontSize: 18, fontWeight: '800', textAlign: 'center' },
  emptyText: { color: '#71807d', fontSize: 14, lineHeight: 20, marginTop: 8, textAlign: 'center' },
  retryButton: { backgroundColor: '#1b746e', borderRadius: 10, marginTop: 18, paddingHorizontal: 16, paddingVertical: 11 },
  retryText: { color: '#ffffff', fontSize: 14, fontWeight: '800' },
});
