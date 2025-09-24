export const formatEventTime = (startTime: string, endTime?: string): string => {
  const start = new Date(startTime);
  const startFormatted = start.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (endTime) {
    const end = new Date(endTime);
    const endFormatted = end.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
    return `${startFormatted} - ${endFormatted}`;
  }

  return startFormatted;
};

export const formatEventDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

export const isEventToday = (dateString: string): boolean => {
  const eventDate = new Date(dateString);
  const today = new Date();
  
  return (
    eventDate.getDate() === today.getDate() &&
    eventDate.getMonth() === today.getMonth() &&
    eventDate.getFullYear() === today.getFullYear()
  );
};

export const sortEventsByTime = (events: any[]): any[] => {
  return events.sort((a, b) => 
    new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
  );
};