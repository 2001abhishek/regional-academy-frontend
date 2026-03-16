import React from 'react';
import { View, ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const ExamsScreen: React.FC = () => {
  const { theme } = useTheme();

  const exams = [
    { id: '1', name: 'JEE Main', date: 'June 2024', difficulty: 'Hard', students: '1.5M' },
    { id: '2', name: 'JEE Advanced', date: 'August 2024', difficulty: 'Very Hard', students: '250K' },
    { id: '3', name: 'NEET', date: 'May 2024', difficulty: 'Hard', students: '2M' },
    { id: '4', name: 'CAT', date: 'November 2024', difficulty: 'Hard', students: '250K' },
    { id: '5', name: 'GMAT', date: 'Year Round', difficulty: 'Medium', students: '100K' },
    { id: '6', name: 'GRE', date: 'Year Round', difficulty: 'Medium', students: '150K' },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: 16,
    },
    examCard: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    examName: {
      fontSize: 16,
      fontWeight: '700',
      color: theme.colors.foreground,
      marginBottom: 8,
    },
    examDetails: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    detailText: {
      fontSize: 12,
      color: theme.colors.mutedForeground,
    },
    difficultyBadge: {
      backgroundColor: '#fee2e2',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 6,
      marginTop: 8,
      alignSelf: 'flex-start',
    },
    difficultyText: {
      fontSize: 12,
      fontWeight: '600',
      color: '#dc2626',
    },
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <Text style={{ fontSize: 20, fontWeight: '700', color: theme.colors.foreground, marginBottom: 16 }}>
          Competitive Exams
        </Text>
        
        {exams.map((exam) => (
          <TouchableOpacity key={exam.id} style={styles.examCard}>
            <Text style={styles.examName}>{exam.name}</Text>
            <View style={styles.examDetails}>
              <View>
                <Text style={styles.detailText}>📅 {exam.date}</Text>
                <Text style={styles.detailText}>👥 {exam.students} students</Text>
              </View>
            </View>
            <View style={styles.difficultyBadge}>
              <Text style={styles.difficultyText}>{exam.difficulty}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default ExamsScreen;
