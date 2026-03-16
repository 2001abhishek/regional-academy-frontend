import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<BottomTabParamList>;
  CourseDetail: { courseId: string };
  InstitutionDetail: { institutionId: string };
  NewsDetail: { newsId: string };
  ExamDetail: { examId: string };
};

export type BottomTabParamList = {
  Home: undefined;
  Categories: undefined;
  Courses: undefined;
  Exams: undefined;
  Institutions: undefined;
  News: undefined;
  Profile: undefined;
};

export interface Course {
  id: string;
  name: string;
  description: string;
  image: string;
  duration: string;
  category: string;
  colleges: string[];
}

export interface Institution {
  id: string;
  name: string;
  type: string;
  location: string;
  rating: number;
  image: string;
  description: string;
  courses: string[];
}

export interface Exam {
  id: string;
  name: string;
  date: string;
  description: string;
  logo: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface News {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  category: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  profile?: string;
  preferences?: {
    courses?: string[];
    exams?: string[];
    notifications?: boolean;
  };
}
