import { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PostList } from '@/components/posts/PostList';
import { Colors } from '@/constants/colors';
import { usePosts } from '@/hooks/usePosts';
import { Search } from '@/pages/home/Search';

export function Home() {
  const [search, setSearch] = useState('');
  const { error, loading, posts, refreshPosts } = usePosts(search);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>Edublog</Text>
        </View>
        <View accessibilityLabel="Perfil" style={styles.avatar}>
          <Text style={styles.avatarText}>EB</Text>
        </View>
      </View>

      <View style={styles.intro}>
        <Text style={styles.title}>Aprenda programação, tecnologia
          e desenvolvimento web com artigos
          criados por estudantes e docentes.</Text>
      </View>

      <Search onChange={setSearch} value={search} />
      <PostList error={error} isSearching={Boolean(search)} loading={loading} onRefresh={refreshPosts} posts={posts} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: Colors.app.background, flex: 1 },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: Platform.select({ web: 20, default: 12 }),
  },
  brand: { color: Colors.app.heading, fontSize: 25, fontWeight: '800', letterSpacing: -1 },
  tagline: { color: Colors.app.subtle, fontSize: 12, marginTop: 2 },
  avatar: { alignItems: 'center', backgroundColor: Colors.app.background, borderRadius: 20, height: 40, justifyContent: 'center', width: 40 },
  avatarText: { color: Colors.app.heading, fontSize: 12, fontWeight: '800' },
  intro: { paddingHorizontal: 24, paddingTop: 34 },
  eyebrow: { color: Colors.app.primary, fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  title: { color: Colors.app.heading, fontSize: 32, fontWeight: '800', letterSpacing: -1.1, lineHeight: 38, marginTop: 8 },
});
