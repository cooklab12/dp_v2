// Wiki types matching backend models

export type QuestionStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

export interface Answer {
  id: string;
  questionId: string;
  body: string;
  author: string;
  authorEmail: string;
  votes: number;
  isAccepted: boolean;
  createdAt: string;
  updatedAt: string;
  comments?: Comment[];
}

export interface Comment {
  id: string;
  parentId: string;
  body: string;
  author: string;
  authorEmail: string;
  createdAt: string;
  updatedAt: string;
}

export interface QuestionSummary {
  id: string;
  title: string;
  author: string;
  domain: string;
  tags: string[];
  votes: number;
  answerCount: number;
  viewCount: number;
  isAnswered: boolean;
  status: QuestionStatus;
  createdAt: string;
  updatedAt: string;
  timeAgo: string;
}

export interface Question {
  id: string;
  title: string;
  body: string;
  author: string;
  authorEmail: string;
  domain: string;
  tags: string[];
  votes: number;
  answerCount: number;
  viewCount: number;
  status: QuestionStatus;
  isAnswered: boolean;
  acceptedAnswerId?: string;
  createdAt: string;
  updatedAt: string;
  answers?: Answer[];
  comments?: Comment[];
}

export interface WikiStats {
  totalQuestions: number;
  totalAnswers: number;
  resolvedQuestions: number;
  openQuestions: number;
  totalViews: number;
  totalTags: number;
  totalDomains: number;
}

export interface AIQuestion {
  id: string;
  question: string;
  answer: string;
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  relatedArticles: string[];
  suggestedTags: string[];
  answered: boolean;
  timestamp: string;
}

export interface ExpertGroup {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  questionCount: number;
}

export interface AIResponse {
  canAnswer: boolean;
  answer?: AIQuestion;
  message?: string;
  groups?: {
    groups: ExpertGroup[];
  };
}

export interface GroupDetails {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  questionCount: number;
  members: string[];
  experts: string[];
}
