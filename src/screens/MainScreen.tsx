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

interface MainScreenProps {
    navigation: any;
}

export const MainScreen: React.FC<MainScreenProps> = ({ navigation }) => {
    const [events, setEvents] = useState<Event[]>([]);
    const [festival, setFestival] = useState<Festival | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const selectedFestival = await storageService.getSelectedFestival();
            const userSchedule = await storageService.getUserSchedule();

            setFestival(selectedFestival);

            if (selectedFestival) {
                // Mark favorite events and sort chronologically
                const eventsWithFavorites = selectedFestival.events.map(event => ({
                    ...event,
                    isFavorite: userSchedule.eventIds.includes(event.id),
                }));

                const sortedEvents = sortEventsByTime(eventsWithFavorites);
                setEvents(sortedEvents);
            }
        } catch (error) {
            console.error('Error loading data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleEventPress = (event: Event) => {
        navigation.navigate('EventDetail', { event });
    };

    const handleFavoritePress = async (event: Event) => {
        try {
            if (event.isFavorite) {
                await storageService.removeEventFromSchedule(event.id);
            } else {
                await storageService.addEventToSchedule(event.id);
            }

            // Update local state
            setEvents(prevEvents =>
                prevEvents.map(e =>
                    e.id === event.id ? { ...e, isFavorite: !e.isFavorite } : e
                )
            );
        } catch () { }
        const handleFavoritePress = async (event: Event) => {
            try {
                if (event.isFavorite) {
                    await storageService.removeEventFromSchedule(event.id);
                } else {
                    await storageService.addEventToSchedule(event.id);
                }

                // Update local state
                setEvents(prevEvents =>
                    prevEvents.map(e =>
                        e.id === event.id ? { ...e, isFavorite: !e.isFavorite } : e
                    )
                );
            } catch (error) {
                console.error('Error updating favorite:', error);
            }

        };
        const handleSelectFestival = () => {
            navigation.navigate('FestivalSelect');
        };
        const renderEvent = ({ item }: { item: Event }) => (
            <EventCard
                event={item}
                onPress={() => handleEventPress(item)}
                onFavorite={() => handleFavoritePress(item)}
            />
        );
        if (!festival) {
            return (
                <SafeAreaView style={styles.container}>
                    <EmptyState
                        title="Welcome to Open Festival"
                        subtitle="Select a festival to view events and create your schedule"
                        actionText="Choose Festival"
                        onAction={handleSelectFestival}
                    />
                </SafeAreaView>
            );
        }
        return (
            <SafeAreaView style={styles.container}>
                <FlatList
                    data={events}
                    renderItem={renderEvent}
                    keyExtractor={item => item.id}
                    numColumns={2}
                    contentContainerStyle={styles.listContent}
                    refreshControl={
                        <RefreshControl refreshing={loading} onRefresh={loadData} />
                    }
                    ListEmptyComponent={
                        <EmptyState
                            title="No Events"
                            subtitle="This festival doesn't have any events yet"
                            emoji="📅"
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