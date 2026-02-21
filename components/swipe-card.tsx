import { Image } from 'expo-image';
import { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Colors } from '@/constants/theme';

export type CardType = 'book' | 'motorcycle';

export type CardData = {
  id: string;
  type: CardType;
  title: string;
  subtitle: string;
  imageUri?: string;
  genre?: string; // for books
  year?: number; // for motorcycles
};

const SWIPE_THRESHOLD = 120;
const ROTATION_FACTOR = 0.1;

type SwipeCardProps = {
  data: CardData;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  index: number;
};

export function SwipeCard({ data, onSwipeLeft, onSwipeRight, index }: SwipeCardProps) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1 - index * 0.03);
  const opacity = useSharedValue(1);

  const triggerSwipeLeft = useCallback(() => {
    onSwipeLeft();
  }, [onSwipeLeft]);

  const triggerSwipeRight = useCallback(() => {
    onSwipeRight();
  }, [onSwipeRight]);

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = e.translationX;
      translateY.value = e.translationY * 0.3;
      const rotation = (e.translationX / 300) * ROTATION_FACTOR * 50;
      opacity.value = 1 - Math.min(Math.abs(e.translationX) / 400, 0.3);
    })
    .onEnd((e) => {
      const shouldDismiss =
        Math.abs(e.translationX) > SWIPE_THRESHOLD || Math.abs(e.velocityX) > 500;
      if (shouldDismiss) {
        const dir = e.translationX > 0 ? 1 : -1;
        translateX.value = withTiming(dir * 500, { duration: 200 }, () => {
          runOnJS(dir === 1 ? triggerSwipeRight : triggerSwipeLeft)();
        });
        translateY.value = withTiming(0);
        opacity.value = withTiming(0);
      } else {
        translateX.value = withSpring(0, { damping: 15 });
        translateY.value = withSpring(0);
        opacity.value = withTiming(1);
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    const rotation = (translateX.value / 300) * ROTATION_FACTOR * 50;
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotation}deg` },
        { scale: scale.value },
      ],
      opacity: opacity.value,
    };
  });

  const leftOverlayStyle = useAnimatedStyle(() => ({
    opacity: Math.min(-translateX.value / 100, 0.8),
  }));

  const rightOverlayStyle = useAnimatedStyle(() => ({
    opacity: Math.min(translateX.value / 100, 0.8),
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <View style={styles.imageContainer}>
          {data.imageUri ? (
            <Image
              source={{ uri: data.imageUri }}
              style={styles.image}
              contentFit="cover"
            />
          ) : (
            <View style={[styles.image, styles.placeholderImage]}>
              <Text style={styles.placeholderText}>
                {data.type === 'book' ? '📚' : '🏍️'}
              </Text>
            </View>
          )}
          <View style={styles.gradient} pointerEvents="none" />
          <Animated.View style={[styles.overlay, styles.nopeOverlay, leftOverlayStyle]}>
            <Text style={styles.overlayText}>NOPE</Text>
          </Animated.View>
          <Animated.View style={[styles.overlay, styles.likeOverlay, rightOverlayStyle]}>
            <Text style={styles.overlayText}>LIKE</Text>
          </Animated.View>
        </View>
        <View style={styles.info}>
          <Text style={styles.title}>{data.title}</Text>
          <Text style={styles.subtitle}>{data.subtitle}</Text>
          {(data.genre || data.year) && (
            <Text style={styles.meta}>
              {data.genre ?? data.year}
            </Text>
          )}
        </View>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    width: '90%',
    maxWidth: 380,
    aspectRatio: 0.7,
    backgroundColor: Colors.dark.card,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.dark.cardBorder,
  },
  imageContainer: {
    flex: 1,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    backgroundColor: Colors.dark.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 80,
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '60%',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  overlay: {
    position: 'absolute',
    top: 40,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 3,
  },
  nopeOverlay: {
    left: 20,
    borderColor: '#EF4444',
  },
  likeOverlay: {
    right: 20,
    borderColor: Colors.dark.ember,
  },
  overlayText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 2,
  },
  info: {
    padding: 20,
    paddingTop: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.dark.text,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    marginTop: 4,
  },
  meta: {
    fontSize: 14,
    color: Colors.dark.ember,
    marginTop: 6,
  },
});
