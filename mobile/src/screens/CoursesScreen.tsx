import React from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const CoursesScreen: React.FC = () => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: 16,
    },
    courseCard: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    courseTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: theme.colors.foreground,
      marginBottom: 8,
    },
    courseDetails: {
      fontSize: 12,
      color: theme.colors.mutedForeground,
      marginBottom: 4,
    },
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <Text style={{ fontSize: 20, fontWeight: '700', color: theme.colors.foreground, marginBottom: 16 }}>
          All Courses
        </Text>
        
        {[1, 2, 3, 4, 5].map((item) => (
          <View key={item} style={styles.courseCard}>
            <Text style={styles.courseTitle}>Course Title {item}</Text>
            <Text style={styles.courseDetails}>📚 Category • Duration: 1 Year</Text>
            <Text style={styles.courseDetails}>🎓 Available at 5+ Colleges</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default CoursesScreen;
