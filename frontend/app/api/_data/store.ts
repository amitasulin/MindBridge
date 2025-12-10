// Simple in-memory mock data store for Next.js route handlers (dev/demo only)

export type ThinkingStyle =
  | 'analytical'
  | 'creative'
  | 'practical'
  | 'strategic'
  | 'intuitive'
  | 'logical'
  | 'innovative'
  | 'systematic';

export interface User {
  id: number;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  createdAt: string;
}

export interface ThinkingProfile {
  userId: number;
  thinkingStyle: ThinkingStyle;
  strengths: string[];
  weaknesses: string[];
  insights?: string;
  assessmentData?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface Match {
  id: number;
  user1Id: number;
  user2Id: number;
  matchScore: number;
  matchType: 'complementary' | 'similar' | 'different';
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface Connection {
  id: number;
  matchId: number;
  user1Id: number;
  user2Id: number;
  connectedAt: string;
  interactionCount: number;
  lastInteractionAt?: string;
}

export interface Interaction {
  id: number;
  connectionId: number;
  interactionType: string;
  content?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

export interface Challenge {
  id: number;
  title: string;
  description?: string;
  challengeType: 'individual' | 'collaborative' | 'group';
  thinkingStyles: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  durationMinutes?: number;
  createdBy?: number;
  createdAt: string;
}

export interface ChallengeParticipation {
  id: number;
  challengeId: number;
  userId: number;
  status: 'in_progress' | 'completed' | 'abandoned';
  progressData?: Record<string, unknown>;
  startedAt: string;
  completedAt?: string;
}

interface Database {
  users: User[];
  profiles: ThinkingProfile[];
  matches: Match[];
  connections: Connection[];
  interactions: Interaction[];
  challenges: Challenge[];
  participations: ChallengeParticipation[];
}

const now = () => new Date().toISOString();

// In-memory store (resets on server restart)
export const db: Database = {
  users: [],
  profiles: [],
  matches: [],
  connections: [],
  interactions: [],
  challenges: [
    {
      id: 1,
      title: 'אתגר חשיבה מהיר',
      description: 'פתור בעיה יצירתית ב-15 דקות עם שותף משלים.',
      challengeType: 'collaborative',
      thinkingStyles: ['creative', 'analytical'],
      difficulty: 'medium',
      durationMinutes: 15,
      createdAt: now(),
    },
  ],
  participations: [],
};

let userSeq = 1;
let matchSeq = 1;
let connectionSeq = 1;
let interactionSeq = 1;
let challengeSeq = 2; // started from 2 because seed = 1
let participationSeq = 1;

export function createUser(data: Omit<User, 'id' | 'createdAt'>): User {
  const user: User = { id: userSeq++, createdAt: now(), ...data };
  db.users.push(user);
  return user;
}

export function findUserById(id: number) {
  return db.users.find((u) => u.id === id) || null;
}

export function findUserByEmail(email: string) {
  return db.users.find((u) => u.email === email) || null;
}

export function upsertProfile(profile: Omit<ThinkingProfile, 'createdAt' | 'updatedAt'>) {
  const existing = db.profiles.find((p) => p.userId === profile.userId);
  const timestamp = now();
  if (existing) {
    Object.assign(existing, profile, { updatedAt: timestamp });
    return existing;
  }
  const newProfile: ThinkingProfile = {
    ...profile,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
  db.profiles.push(newProfile);
  return newProfile;
}

export function getProfile(userId: number) {
  return db.profiles.find((p) => p.userId === userId) || null;
}

export function createMatch(entry: Omit<Match, 'id' | 'createdAt' | 'updatedAt' | 'status'>) {
  const match: Match = {
    id: matchSeq++,
    status: 'pending',
    createdAt: now(),
    updatedAt: now(),
    ...entry,
  };
  db.matches.push(match);
  return match;
}

export function acceptMatch(matchId: number) {
  const match = db.matches.find((m) => m.id === matchId);
  if (!match) return null;
  match.status = 'accepted';
  match.updatedAt = now();
  const connection: Connection = {
    id: connectionSeq++,
    matchId: match.id,
    user1Id: match.user1Id,
    user2Id: match.user2Id,
    connectedAt: now(),
    interactionCount: 0,
  };
  db.connections.push(connection);
  return { match, connection };
}

export function createChallenge(data: Omit<Challenge, 'id' | 'createdAt'>) {
  const challenge: Challenge = { id: challengeSeq++, createdAt: now(), ...data };
  db.challenges.push(challenge);
  return challenge;
}

export function joinChallenge(challengeId: number, userId: number) {
  const exists = db.participations.find(
    (p) => p.challengeId === challengeId && p.userId === userId
  );
  if (exists) return exists;
  const participation: ChallengeParticipation = {
    id: participationSeq++,
    challengeId,
    userId,
    status: 'in_progress',
    startedAt: now(),
  };
  db.participations.push(participation);
  return participation;
}

export function toClientUser(user: User) {
  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
  };
}


