import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '@/auth/AuthContext';
import { PostList } from '@/components/posts/PostList';
import { Colors } from '@/constants/colors';
import { usePosts } from '@/hooks/usePosts';
import type { RootStackParamList } from '@/navigation/types';
import { Search } from '@/pages/home/Search';

export function Home() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { session } = useAuth();
  const [search, setSearch] = useState('');
  const { error, loading, posts, refreshPosts } = usePosts(search);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Pressable accessibilityLabel="Ir para a página inicial" accessibilityRole="button" onPress={() => navigation.popToTop()} style={({ pressed }) => [styles.brandButton, pressed && styles.pressed]}>
          <Text style={styles.brand}>Edublog</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => navigation.navigate(session ? 'TeacherPostManagement' : 'TeacherLogin')} style={({ pressed }) => [styles.teacherButton, pressed && styles.pressed]}>
          <Text style={styles.teacherButtonText}>{session ? 'Gerenciar posts' : 'Login'}</Text>
        </Pressable>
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
  brandButton: { paddingVertical: 4 },
  teacherButton: { borderColor: Colors.app.border, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 9 },
  teacherButtonText: { color: Colors.app.heading, fontSize: 12, fontWeight: '800' },
  pressed: { opacity: 0.72 },
  intro: { paddingHorizontal: 24, paddingTop: 34 },
  eyebrow: { color: Colors.app.primary, fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  title: { color: Colors.app.heading, fontSize: 32, fontWeight: '800', letterSpacing: -1.1, lineHeight: 38, marginTop: 8 },
});
