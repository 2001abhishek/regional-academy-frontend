import React from 'react';
import { View, ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useTheme } from '../contexts/ThemeContext';

type Props = NativeStackScreenProps<RootStackParamList, 'InstitutionDetail'>;

const InstitutionDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { theme } = useTheme();
  const { institutionId } = route.params;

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
    ratingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    rating: {
      fontSize: 14,
      fontWeight: '600',
      color: theme.colors.foreground,
      marginRight: 8,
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
        <Text style={styles.title}>Top Engineering College</Text>
        
        <View style={styles.ratingRow}>
          <Text style={styles.rating}>⭐ 4.8/5.0</Text>
          <Text style={{ fontSize: 12, color: theme.colors.mutedForeground }}>Based on 1,200+ reviews</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.sectionContent}>
            A premier engineering institution offering world-class education
            with state-of-the-art infrastructure and experienced faculty.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location</Text>
          <Text style={styles.sectionContent}>📍 New Delhi, India</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Courses Offered</Text>
          <Text style={styles.sectionContent}>
            • B.Tech in Mechanical Engineering
            • B.Tech in Civil Engineering
            • B.Tech in Electrical Engineering
            • B.Tech in Computer Engineering
            • M.Tech Programs
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Admission Process</Text>
          <Text style={styles.sectionContent}>
            • JEE Main Qualified
            • JEE Advanced Rank
            • Personal Interview
            • Document Verification
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact</Text>
          <Text style={styles.sectionContent}>
            📧 admissions@college.edu
            📞 +91-11-XXXX-XXXX
            🌐 www.college.edu
          </Text>
        </View>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Get Free Counselling</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { backgroundColor: theme.colors.border }]}>
          <Text style={[styles.buttonText, { color: theme.colors.primary }]}>Save Institution</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default InstitutionDetailScreen;
