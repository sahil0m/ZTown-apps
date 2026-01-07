import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors } from '../../theme';
import { AppHeader } from '../../components/AppHeader';
import { SectionTitle } from '../../components/SectionTitle';

export const CollectionScreen = ({ navigation }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  // Debug logging
  console.log('CollectionScreen rendering...', {
    navigation: !!navigation,
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AppHeader
        title="Collection"
        onBack={() => navigation.goBack()}
        showBack={false}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <SectionTitle
          title="All Categories"
          subtitle="Browse our complete collection"
        />
        <Text style={[styles.comingSoon, { color: colors.textSecondary }]}>
          Collection view coming soon
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  comingSoon: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 40,
  },
});


