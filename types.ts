
export interface Task {
  id: string;
  text: string;
  completed: boolean;
  subTasks?: SubTask[];
}

export interface SubTask {
  id: string;
  text: string;
  completed: boolean;
}

export enum FilterStatus {
  ALL = 'All',
  ACTIVE = 'Active',
  COMPLETED = 'Completed',
}
   