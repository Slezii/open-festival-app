import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as DocumentPicker from 'expo-document-picker';
import { Image } from 'expo-image';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/EmptyState';
import { Festival } from '@/types';
import { apiService } from '@/services/api';
import { storageService } from '@/services/storage';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '@/constants/theme';

interface FestivalSelectScreenProps {
  navigation: any;
}

export const FestivalSelectScreen: React.FC<FestivalSelectScreenProps> = ({ 
  navigation 
}) => {
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadFestivals();
  }, []);

  const loadFestivals = async () => {
    setLoading(true);
    try {
      const fetchedFestivals = await apiService.fetchFestivals();
      setFestivals(fetchedFestivals);
    } catch (error) {
      console.error('Error loading festivals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectFestival = async (festival: Festival) => {
    try {
      await storageService.setSelectedFestival(festival);
      navigation.navigate('Home');
    } catch (error) {
      console.error('Error selecting festival:', error);
      Alert.alert('Error', 'Failed to select festival');
    }
  };

  const handleImportJson = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/json',
        copyToCacheDirectory: true,
      });

      if (result.type === 'success') {
        const response = await fetch(result.uri);
        const jsonData = await response.json();
        
        const festival = await apiService.importFestivalFromJson(jsonData);
        if (festival) {
          await storageService.setSelectedFestival(festival);
          Alert.alert(
            'Success',
            'Festival imported successfully!',
            [{ text: 'OK', onPress: () => navigation.navigate('Home') }]
          );
        } else {
          Alert.alert('Error', 'Invalid festival JSON format');
        }
      }
    } catch (error) {
      console.error('Error importing JSON:', error);
      Alert.alert('Error', 'Failed to import festival JSON');
    }
  };

  const renderFestival = ({ item }: { item: Festival }) => (
    <TouchableOpacity
      style={styles.festivalCard}
      onPress={() => handleSelectFestival(item)}
    >
      <Image
        source={{ uri: item.imageUrl }}
        style={styles.festivalImage}
        contentFit="cover"
      />
      <View style={styles.festivalInfo}>
        <Text style={styles.festivalName}>{item.name}</Text>
        <Text style={styles.festivalLocation}>{item.location}</Text>
        <Text style={styles.festivalDates}>
          {new Date(item.startDate).toLocaleDateString()} - {new Date(item.endDate).toLocaleDateString()}
        </Text>
        <Text style={styles.festivalDescription} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Select Festival</Text>
        <Button
          title="Import JSON"
          onPress={handleImportJson}
          variant="outline"
          size="small"
        />
      </View>

      <FlatList
        data={festivals}
        renderItem={renderFestival}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <EmptyState
            title="No Festivals Available"
            subtitle="Import a festival JSON file or check back later"
            emoji="🎵"
            actionText="Import JSON"
            onAction={handleImportJson}
          />
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '600',
    color: COLORS.text,
  },
  listContent: {
    padding: SPACING.md,
  },
  festivalCard: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  festivalImage: {
    width: '100%',
    height: 150,
  },
  festivalInfo: {
    padding: SPACING.md,
  },
  festivalName: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  festivalLocation: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  festivalDates: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    fontWeight: '500',
    marginBottom: SPACING.sm,
  },
  festivalDescription: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
});