import { Festival, Event, ApiResponse } from '@/types';
import { API_ENDPOINTS } from '@/constants/theme';

class ApiService {
  private baseUrl: string = API_ENDPOINTS.BASE_URL;

  async fetchFestivals(): Promise<Festival[]> {
    try {
      const response = await fetch(`${this.baseUrl}${API_ENDPOINTS.FESTIVALS}`);
      const data: ApiResponse<Festival[]> = await response.json();
      return data.success ? data.data : [];
    } catch (error) {
      console.error('Error fetching festivals:', error);
      return [];
    }
  }

  async fetchFestivalById(id: string): Promise<Festival | null> {
    try {
      const response = await fetch(`${this.baseUrl}${API_ENDPOINTS.FESTIVALS}/${id}`);
      const data: ApiResponse<Festival> = await response.json();
      return data.success ? data.data : null;
    } catch (error) {
      console.error('Error fetching festival:', error);
      return null;
    }
  }

  async fetchEvents(festivalId: string): Promise<Event[]> {
    try {
      const response = await fetch(`${this.baseUrl}${API_ENDPOINTS.EVENTS}?festivalId=${festivalId}`);
      const data: ApiResponse<Event[]> = await response.json();
      return data.success ? data.data : [];
    } catch (error) {
      console.error('Error fetching events:', error);
      return [];
    }
  }

  async importFestivalFromJson(jsonData: any): Promise<Festival | null> {
    try {
      // Validate and transform JSON data to Festival format
      const festival: Festival = {
        id: jsonData.id || Date.now().toString(),
        name: jsonData.name || 'Imported Festival',
        description: jsonData.description || '',
        startDate: jsonData.startDate || new Date().toISOString(),
        endDate: jsonData.endDate || new Date().toISOString(),
        location: jsonData.location || '',
        imageUrl: jsonData.imageUrl || '',
        events: jsonData.events || [],
      };
      return festival;
    } catch (error) {
      console.error('Error importing festival from JSON:', error);
      return null;
    }
  }
}

export const apiService = new ApiService();