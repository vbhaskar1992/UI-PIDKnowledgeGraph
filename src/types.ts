export type Role = 'user' | 'model' | 'error';

export const Role = {
  USER: 'user' as Role,
  MODEL: 'model' as Role,
  ERROR: 'error' as Role,
};

export interface Message {
  role: Role;
  content: string;
  cypher?: string;
  results?: any;
}
