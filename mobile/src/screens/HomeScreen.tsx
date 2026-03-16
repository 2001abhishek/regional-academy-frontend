import React from 'react';
import { View, ScrollView, Text, TouchableOpacity, Image, StyleSheet, FlatList } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useQuery } from '@tanstack/react-query';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'MainTabs'>;

const HomeScreen: React.FC = ({ navigation }: any) => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      paddingBottom: 20,
    },
    heroSection: {
      paddingHorizontal: 16,
      paddingVertical: 24,
      backgroundColor: '#5b72ee',
    },
    heroTitle: {
      fontSize: 28,
      fontWeight: '700',
      color: '#ffffff',
      marginBottom: 8,
    },
    heroSubtitle: {
      fontSize: 14,
      color: '#ffffff',
      opacity: 0.9,
      marginBottom: 16,
    },
    heroButton: {
      backgroundColor: '#ffffff',
      paddingHorizontal: 24,
      paddingVertical: 12,
      borderRadius: 8,
      width: 'auto',
      alignSelf: 'flex-start',
    },
    heroButtonText: {
      color: '#5b72ee',
      fontWeight: '600',
      fontSize: 14,
    },
    section: {
      paddingHorizontal: 16,
      paddingVertical: 20,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: theme.colors.foreground,
      marginBottom: 12,
    },
    cardGrid: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 12,
    },
    card: {
      flex: 1,
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      marginHorizontal: 6,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    cardIcon: {
      fontSize: 32,
      marginBottom: 8,
    },
    cardText: {
      fontSize: 12,
      fontWeight: '600',
      color: theme.colors.foreground,
      textAlign: 'center',
    },
    carouselItem: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      marginRight: 12,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    carouselImage: {
      width: 280,
      height: 200,
      backgroundColor: theme.colors.muted,
    },
    carouselContent: {
      padding: 12,
    },
    carouselTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: theme.colors.foreground,
    },
    carouselDescription: {
      fontSize: 12,
      color: theme.colors.mutedForeground,
      marginTop: 4,
    },
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <Text style={styles.heroTitle}>Welcome to Regional Academy</Text>
        <Text style={styles.heroSubtitle}>
          Your gateway to world-class education and career guidance
        </Text>
        <TouchableOpacity style={styles.heroButton}>
          <Text style={styles.heroButtonText}>Get Started</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Access */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Access</Text>
        <View style={styles.cardGrid}>
          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('Categories')}
          >
            <Text style={styles.cardIcon}>📚</Text>
            <Text style={styles.cardText}>Courses</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('Exams')}
          >
            <Text style={styles.cardIcon}>✏️</Text>
            <Text style={styles.cardText}>Exams</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.card}
            onPress={() => navigation.navigate('Institutions')}
          >
            <Text style={styles.cardIcon}>🏫</Text>
            <Text style={styles.cardText}>Colleges</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Featured Courses */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Courses</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[1, 2, 3].map((item) => (
            <View key={item} style={styles.carouselItem}>
              <View style={styles.carouselImage} />
              <View style={styles.carouselContent}>
                <Text style={styles.carouselTitle}>Engineering</Text>
                <Text style={styles.carouselDescription}>
                  Explore top engineering courses
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Top Institutions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Top Institutions</Text>
        {[1, 2, 3].map((item) => (
          <View
            key={item}
            style={{
              flexDirection: 'row',
              backgroundColor: theme.colors.card,
              borderRadius: 12,
              padding: 12,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: theme.colors.border,
            }}
          >
            <View
              style={{
                width: 80,
                height: 80,
                backgroundColor: theme.colors.muted,
                borderRadius: 8,
              }}
            />
            <View style={{ flex: 1, marginLeft: 12, justifyContent: 'center' }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: theme.colors.foreground }}>
                Top College {item}
              </Text>
              <Text style={{ fontSize: 12, color: theme.colors.mutedForeground, marginTop: 4 }}>
                Engineering • Location
              </Text>
              <View style={{ flexDirection: 'row', marginTop: 8 }}>
                <Text style={{ color: '#fbbf24' }}>★★★★★</Text>
                <Text style={{ marginLeft: 8, fontSize: 12, color: theme.colors.mutedForeground }}>
                  4.5/5
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
