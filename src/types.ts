export type Task = {
  id: string;
  text: string;
  done: boolean;
};

export const Filters = ["All", "Active", "Completed"] as const;

export type Filter = (typeof Filters)[number];
