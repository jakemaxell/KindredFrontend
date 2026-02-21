import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ThemedView style={styles.content}>
        <ThemedText type="title">Profile</ThemedText>
        <ThemedText style={styles.tagline}>
          Your book & ride preferences
        </ThemedText>
        <View style={styles.placeholder}>
          <ThemedText style={styles.placeholderText}>
            Connect your Goodreads, add your favorite bikes, and fine-tune your taste.
          </ThemedText>
          <ThemedText style={styles.comingSoon}>Coming soon</ThemedText>
        </View>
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
  },
  placeholder: {
    marginTop: 32,
    padding: 24,
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2D2D2D',
  },
  placeholderText: {
    color: '#9CA3AF',
    lineHeight: 24,
  },
  comingSoon: {
    marginTop: 16,
    color: '#E85D04',
    fontWeight: '600',
  },
});
