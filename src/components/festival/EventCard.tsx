import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Event } from '@/types';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '@/constants/theme';
import { formatEventTime } from '@/utils/dateHelpers';

interface EventCardProps {
  event: Event;
  onPress: () => void;
  onFavorite: () => void;
}

const { width } = Dimensions.get('window');
const cardWidth = (width - SPACING.md * 3) / 2;

export const EventCard: React.FC<EventCardProps> = ({
  event,
  onPress,
  onFavorite,
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.card}>
        <Image
          source={{ uri: event.imageUrl }}
          style={styles.image}
          contentFit="cover"
          placeholder="L6PZfSi_.AyE_3t7t7R**0o#DgR4"
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.gradient}
        />
        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={2}>
            {event.title}
          </Text>
          <Text style={styles.time}>
            {formatEventTime(event.startTime, event.endTime)}
          </Text>
          {event.artist && (
            <Text style={styles.artist} numberOfLines={1}>
              {event.artist}
            </Text>
          )}
        </View>
        <TouchableOpacity style={styles.favoriteButton} onPress={onFavorite}>
          <Text style={styles.favoriteIcon}>
            {event.isFavorite ? '★' : '☆'}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: SPACING.xs,
  },
  card: {
    width: cardWidth,
    height: 200,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
    backgroundColor: COLORS.surface,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    position: 'absolute',
    bottom: SPACING.sm,
    left: SPACING.sm,
    right: SPACING.sm,
  },
  title: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  time: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.sm,
    opacity: 0.9,
  },
  artist: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.sm,
    opacity: 0.8,
    marginTop: SPACING.xs,
  },
  favoriteButton: {
    position: 'absolute',
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteIcon: {
    color: COLORS.accent,
    fontSize: 18,
  },
});