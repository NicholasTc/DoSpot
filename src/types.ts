export type Task = {
  id: string;
  title: string;
  completed: boolean;
  triggerOnEnter: boolean;
  triggerOnExit: boolean;
  createdAt: string;
};

export type Place = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  radius: number;
  tasks: Task[];
};

export type TriggerType = 'enter' | 'exit' | 'both';

export type PlaceSearchResult = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  address?: string;
};
