import React from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const NewsScreen: React.FC = () => {
  const { theme } = useTheme();

  const newsItems = [
    { id: '1', title: 'JEE Main 2024 Results Declared', date: '15 Mar 2024' },
    { id: '2', title: 'NEET UG 2024 Registration Begins', date: '14 Mar 2024' },
    { id: '3', title: 'CAT 2024 Admit Cards Released', date: '13 Mar 2024' },
    { id: '4', title: 'Top 100 Engineering Colleges Rankings', date: '12 Mar 2024' },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: 16,
    },
    newsCard: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    newsTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: theme.colors.foreground,
      marginBottom: 8,
    },
    newsDate: {
      fontSize: 12,
      color: theme.colors.mutedForeground,
    },
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <Text style={{ fontSize: 20, fontWeight: '700', color: theme.colors.foreground, marginBottom: 16 }}>
          Latest News
        </Text>
        
        {newsItems.map((news) => (
          <View key={news.id} style={styles.newsCard}>
            <Text style={styles.newsTitle}>{news.title}</Text>
            <Text style={styles.newsDate}>{news.date}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default NewsScreen;
