import React from 'react';
import { View, ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useTheme } from '../contexts/ThemeContext';

type Props = NativeStackScreenProps<RootStackParamList, 'CourseDetail'>;

const CourseDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { theme } = useTheme();
  const { courseId } = route.params;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    heroImage: {
      width: '100%',
      height: 200,
      backgroundColor: theme.colors.primary,
    },
    content: {
      padding: 16,
    },
    title: {
      fontSize: 22,
      fontWeight: '700',
      color: theme.colors.foreground,
      marginBottom: 12,
    },
    section: {
      marginBottom: 20,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: theme.colors.foreground,
      marginBottom: 8,
    },
    sectionContent: {
      fontSize: 14,
      color: theme.colors.mutedForeground,
      lineHeight: 22,
    },
    button: {
      backgroundColor: theme.colors.primary,
      paddingVertical: 12,
      borderRadius: 8,
      alignItems: 'center',
      marginBottom: 12,
    },
    buttonText: {
      color: '#ffffff',
      fontSize: 16,
      fontWeight: '600',
    },
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.heroImage} />
      
      <View style={styles.content}>
        <Text style={styles.title}>Engineering Course</Text>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <Text style={styles.sectionContent}>
            This is a comprehensive engineering course that covers all major disciplines
            including mechanical, civil, electrical, and computer engineering.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Duration</Text>
          <Text style={styles.sectionContent}>4 Years (Bachelor's Degree)</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Eligibility</Text>
          <Text style={styles.sectionContent}>
            • 10+2 with PCM (Physics, Chemistry, Mathematics)
            • Minimum 50% aggregate
            • JEE Main or equivalent exam
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Colleges Offering</Text>
          <Text style={styles.sectionContent}>
            • IIT Delhi
            • IIT Bombay
            • Delhi Technological University
            • BITS Pilani
          </Text>
        </View>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Get Free Counselling</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { backgroundColor: theme.colors.border }]}>
          <Text style={[styles.buttonText, { color: theme.colors.primary }]}>Save Course</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default CourseDetailScreen;
