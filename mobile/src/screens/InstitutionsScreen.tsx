import React from 'react';
import { View, ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const InstitutionsScreen: React.FC = () => {
  const { theme } = useTheme();

  const institutions = [
    { id: '1', name: 'IIT Delhi', type: 'NIT', courses: 15, rating: 4.8 },
    { id: '2', name: 'AIIMS Delhi', type: 'Medical', courses: 8, rating: 4.7 },
    { id: '3', name: 'Delhi University', type: 'University', courses: 120, rating: 4.5 },
    { id: '4', name: 'IIT Bombay', type: 'NIT', courses: 18, rating: 4.9 },
    { id: '5', name: 'BITS Pilani', type: 'Private', courses: 20, rating: 4.6 },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: 16,
    },
    institutionCard: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    institutionName: {
      fontSize: 16,
      fontWeight: '700',
      color: theme.colors.foreground,
      marginBottom: 8,
    },
    detailRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    detailText: {
      fontSize: 12,
      color: theme.colors.mutedForeground,
    },
    ratingBadge: {
      backgroundColor: '#fef3c7',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 6,
      marginTop: 8,
      alignSelf: 'flex-start',
    },
    ratingText: {
      fontSize: 12,
      fontWeight: '600',
      color: '#d97706',
    },
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <Text style={{ fontSize: 20, fontWeight: '700', color: theme.colors.foreground, marginBottom: 16 }}>
          Top Institutions
        </Text>
        
        {institutions.map((institution) => (
          <TouchableOpacity key={institution.id} style={styles.institutionCard}>
            <Text style={styles.institutionName}>{institution.name}</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailText}>📍 {institution.type}</Text>
              <Text style={styles.detailText}>{institution.courses} courses</Text>
            </View>
            <View style={styles.ratingBadge}>
              <Text style={styles.ratingText}>⭐ {institution.rating}/5</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default InstitutionsScreen;
