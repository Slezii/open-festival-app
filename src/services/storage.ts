import AsyncStorage from '@react-native-async-storage/async-storage';
import { Festival, UserSchedule } from '@/types';

class StorageService {
  private readonly FESTIVAL_KEY = '@selected_festival';
  private readonly SCHEDULE_KEY = '@user_schedule';

  async setSelectedFestival(festival: Festival): Promise<void> {
    try {
      await AsyncStorage.setItem(this.FESTIVAL_KEY, JSON.stringify(festival));
    } catch (error) {
      console.error('Error saving festival:', error);
    }
  }

  async getSelectedFestival(): Promise<Festival | null> {
    try {
      const festivalData = await AsyncStorage.getItem(this.FESTIVAL_KEY);
      return festivalData ? JSON.parse(festivalData) : null;
    } catch (error) {
      console.error('Error loading festival:', error);
      return null;
    }
  }

  async getUserSchedule(): Promise<UserSchedule> {
    try {
      const scheduleData = await AsyncStorage.getItem(this.SCHEDULE_KEY);
      return scheduleData ? JSON.parse(scheduleData) : { eventIds: [] };
    } catch (error) {
      console.error('Error loading schedule:', error);
      return { eventIds: [] };
    }
  }

  async addEventToSchedule(eventId: string): Promise<void> {
    try {
      const schedule = await this.getUserSchedule();
      if (!schedule.eventIds.includes(eventId)) {
        schedule.eventIds.push(eventId);
        await AsyncStorage.setItem(this.SCHEDULE_KEY, JSON.stringify(schedule));
      }
    } catch (error) {
      console.error('Error adding event to schedule:', error);
    }
  }

  async removeEventFromSchedule(eventId: string): Promise<void> {
    try {
      const schedule = await this.getUserSchedule();
      schedule.eventIds = schedule.eventIds.filter(id => id !== eventId);
      await AsyncStorage.setItem(this.SCHEDULE_KEY, JSON.stringify(schedule));
    } catch (error) {
      console.error('Error removing event from schedule:', error);
    }
  }

  async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([this.FESTIVAL_KEY, this.SCHEDULE_KEY]);
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }
}

export const storageService = new StorageService();