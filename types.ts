// types.ts

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Resource {
  id: string;
  title: string;
  type: string;
  category: CategoryType;
  difficulty: Difficulty;
  // Add other fields as needed
}

export type CategoryType = 'Programming' | 'Aptitude' | 'Soft Skills' | 'Other';

export interface StudentProfile {
  id: string;
  name: string;
  progress: {
    completedIds: string[];
    // Add other progress fields as needed
  };
  // Add other fields as needed
}
