import React from 'react';
import { View, ScrollView, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const CategoriesScreen: React.FC = () => {
  const { theme } = useTheme();

  const categories = [
    { id: '1', name: 'Engineering', icon: '⚙️', courses: 245 },
    { id: '2', name: 'Medical', icon: '🏥', courses: 189 },
    { id: '3', name: 'Management', icon: '💼', courses: 156 },
    { id: '4', name: 'Arts & Humanities', icon: '🎨', courses: 203 },
    { id: '5', name: 'Science', icon: '🔬', courses: 178 },
    { id: '6', name: 'Law', icon: '⚖️', courses: 92 },
    { id: '7', name: 'Commerce', icon: '📊', courses: 124 },
    { id: '8', name: 'Design', icon: '🖌️', courses: 87 },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      padding: 16,
    },
    categoryCard: {
      backgroundColor: theme.colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    icon: {
      fontSize: 32,
      marginRight: 12,
    },
    details: {
      flex: 1,
    },
    name: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.colors.foreground,
    },
    courses: {
      fontSize: 12,
      color: theme.colors.mutedForeground,
      marginTop: 4,
    },
    arrow: {
      fontSize: 18,
      color: theme.colors.primary,
    },
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <Text style={{ fontSize: 20, fontWeight: '700', color: theme.colors.foreground, marginBottom: 16 }}>
          Course Categories
        </Text>
        
        {categories.map((category) => (
          <TouchableOpacity key={category.id} style={styles.categoryCard}>
            <Text style={styles.icon}>{category.icon}</Text>
            <View style={styles.details}>
              <Text style={styles.name}>{category.name}</Text>
              <Text style={styles.courses}>{category.courses} courses available</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default CategoriesScreen;
