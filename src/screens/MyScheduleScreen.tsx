import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EventCard } from '@/components/festival/EventCard';
import { EmptyState } from '@/components/common/EmptyState';
import { Event, Festival } from '@/types';
import { storageService } from '@/services/storage';
import { COLORS, SPACING } from '@/constants/theme';
import { sortEventsByTime } from '@/utils/dateHelpers';

interface MyScheduleScreenProps {
  navigation: any;
}

export const MyScheduleScreen: React.FC<MyScheduleScreenProps> = ({ 
  navigation 
}) => {
  const [favoriteEvents, setFavoriteEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadFavoriteEvents();
  }, []);

  const loadFavoriteEvents = async () => {
    setLoading(true);
    try {
      const festival = await storageService.getSelectedFestival();
      const userSchedule = await storageService.getUserSchedule();
      
      if (festival && userSchedule.eventIds.length > 0) {
        const favorites = festival.events
          .filter(event => userSchedule.eventIds.includes(event.id))
          .map(event => ({ ...event, isFavorite: true }));
        
        const sortedFavorites = sortEventsByTime(favorites);
        setFavoriteEvents(sortedFavorites);
      } else {
        setFavoriteEvents([]);
      }
    } catch (error) {
      console.error('Error loading favorite events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEventPress = (event: Event) => {
    navigation.navigate('EventDetail', { event });
  };

  const handleRemoveFavorite = async (event: Event) => {
    try {
      await storageService.removeEventFromSchedule(event.id);
      setFavoriteEvents(prev => prev.filter(e => e.id !== event.id));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  const handleBrowseEvents = () => {
    navigation.navigate('Home');
  };

  const renderEvent = ({ item }: { item: Event }) => (
    <EventCard
      event={item}
      onPress={() => handleEventPress(item)}
      onFavorite={() => handleRemoveFavorite(item)}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={favoriteEvents}
        renderItem={renderEvent}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={loadFavoriteEvents} />
        }
        ListEmptyComponent={
          <EmptyState
            title="No Events in Schedule"
            subtitle="Add events to your personal schedule by tapping the star icon"
            emoji="⭐"
            actionText="Browse Events"
            onAction={handleBrowseEvents}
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
  listContent: {
    padding: SPACING.sm,
  },
});