import { NextRequest, NextResponse } from 'next/server';
import { findUserById, toClientUser, User } from '../_data/store';

export function getAuthUser(request: NextRequest): User | null {
  const auth = request.headers.get('authorization');
  if (!auth || !auth.toLowerCase().startsWith('bearer ')) return null;
  const token = auth.slice(7);
  const match = token.match(/^mock-token-(\d+)$/);
  if (!match) return null;
  const userId = Number(match[1]);
  return findUserById(userId);
}

export function requireAuth(request: NextRequest) {
  const user = getAuthUser(request);
  if (!user) {
    return {
      error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
      user: null,
    };
  }
  return { user, clientUser: toClientUser(user) };
}

export function createToken(userId: number) {
  return `mock-token-${userId}`;
}


