export interface Festival {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  imageUrl: string;
  events: Event[];
}

export interface Event {
  id: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  date: string;
  location: string;
  category: string;
  imageUrl: string;
  isFavorite?: boolean;
  artist?: string;
  stage?: string;
}

export interface UserSchedule {
  eventIds: string[];
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export type RootStackParamList = {
  Main: undefined;
  EventDetail: { event: Event };
  FestivalSelect: undefined;
  MySchedule: undefined;
  Settings: undefined;
};