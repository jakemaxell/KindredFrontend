import * as Haptics from 'expo-haptics';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SwipeCard, type CardData } from '@/components/swipe-card';
import { useSwipe } from '@/contexts/swipe-context';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { MOCK_CARDS } from '@/data/mock-cards';
import { ThemedText } from '@/components/themed-text';

export default function SwipeScreen() {
  const [cards, setCards] = useState<CardData[]>(MOCK_CARDS);
  const { addLike } = useSwipe();

  const handleSwipeRight = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const top = cards[0];
    if (top) {
      addLike(top);
      setCards((prev) => prev.slice(1));
    }
  }, [cards, addLike]);

  const handleSwipeLeft = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCards((prev) => prev.slice(1));
  }, []);

  const topCard = cards[0];
  const nextCard = cards[1];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <ThemedText type="title">Kindred</ThemedText>
        <ThemedText style={styles.tagline}>
          Books & Bikes • Swipe to connect
        </ThemedText>
      </View>

      <View style={styles.cardStack}>
        {nextCard && (
          <View style={styles.nextCard}>
            <SwipeCard
              data={nextCard}
              onSwipeLeft={handleSwipeLeft}
              onSwipeRight={handleSwipeRight}
              index={1}
            />
          </View>
        )}
        {topCard ? (
          <SwipeCard
            data={topCard}
            onSwipeLeft={handleSwipeLeft}
            onSwipeRight={handleSwipeRight}
            index={0}
          />
        ) : (
          <View style={styles.emptyState}>
            <ThemedText type="title" style={styles.emptyTitle}>
              No more cards
            </ThemedText>
            <ThemedText style={styles.emptySubtitle}>
              Check your matches or come back later for new recommendations.
            </ThemedText>
          </View>
        )}
      </View>

      {topCard && (
        <View style={styles.actions}>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              handleSwipeLeft();
            }}
            style={({ pressed }) => [
              styles.actionButton,
              styles.nopeButton,
              pressed && styles.actionPressed,
            ]}>
            <IconSymbol name="close" size={32} color="#EF4444" />
          </Pressable>
          <Pressable
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              handleSwipeRight();
            }}
            style={({ pressed }) => [
              styles.actionButton,
              styles.likeButton,
              pressed && styles.actionPressed,
            ]}>
            <IconSymbol name="heart.fill" size={32} color={Colors.dark.ember} />
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
  },
  tagline: {
    marginTop: 4,
    color: '#9CA3AF',
    fontSize: 14,
  },
  cardStack: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextCard: {
    position: 'absolute',
  },
  emptyState: {
    padding: 48,
    alignItems: 'center',
  },
  emptyTitle: {
    textAlign: 'center',
  },
  emptySubtitle: {
    marginTop: 12,
    textAlign: 'center',
    color: '#9CA3AF',
    lineHeight: 24,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 48,
    paddingVertical: 32,
    paddingBottom: 48,
  },
  actionButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nopeButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 2,
    borderColor: 'rgba(239, 68, 68, 0.5)',
  },
  likeButton: {
    backgroundColor: 'rgba(232, 93, 4, 0.2)',
    borderWidth: 2,
    borderColor: Colors.dark.ember,
  },
  actionPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
});
