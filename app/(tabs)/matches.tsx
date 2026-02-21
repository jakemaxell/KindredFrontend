import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { CardData } from '@/components/swipe-card';
import { useSwipe } from '@/contexts/swipe-context';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function MatchesScreen() {
  const { likes: matches } = useSwipe();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ThemedView style={styles.content}>
        <ThemedText type="title">Matches</ThemedText>
        <ThemedText style={styles.tagline}>
          Your liked books and bikes
        </ThemedText>

        {matches.length === 0 ? (
          <View style={styles.emptyState}>
            <ThemedText style={styles.emptyEmoji}>🔥</ThemedText>
            <ThemedText style={styles.emptyTitle}>No matches yet</ThemedText>
            <ThemedText style={styles.emptySubtitle}>
              Swipe right on books and bikes you love. When you match, they&apos;ll show up here.
            </ThemedText>
          </View>
        ) : (
          <View style={styles.list}>
            {matches.map((match) => (
              <View key={match.id} style={styles.matchCard}>
                {match.imageUri ? (
                  <Image
                    source={{ uri: match.imageUri }}
                    style={styles.thumbnail}
                    contentFit="cover"
                  />
                ) : (
                  <View style={[styles.thumbnail, styles.placeholder]}>
                    <ThemedText style={styles.placeholderEmoji}>
                      {match.type === 'book' ? '📚' : '🏍️'}
                    </ThemedText>
                  </View>
                )}
                <View style={styles.matchInfo}>
                  <ThemedText type="defaultSemiBold">{match.title}</ThemedText>
                  <ThemedText style={styles.matchSubtitle}>{match.subtitle}</ThemedText>
                </View>
              </View>
            ))}
          </View>
        )}
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  tagline: {
    marginTop: 8,
    color: '#9CA3AF',
    fontSize: 16,
    marginBottom: 24,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  emptySubtitle: {
    marginTop: 12,
    textAlign: 'center',
    color: '#9CA3AF',
    lineHeight: 24,
  },
  list: {
    gap: 16,
  },
  matchCard: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2D2D2D',
  },
  thumbnail: {
    width: 80,
    height: 80,
  },
  placeholder: {
    backgroundColor: '#2D2D2D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderEmoji: {
    fontSize: 32,
  },
  matchInfo: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  matchSubtitle: {
    marginTop: 4,
    color: '#9CA3AF',
    fontSize: 14,
  },
});
