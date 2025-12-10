import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '../../_lib/auth';
import { createMatch, db, getProfile } from '../../_data/store';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { error, user } = requireAuth(request);
  if (!user) return error!;

  const targetUserId = Number(params.id);
  if (!targetUserId || targetUserId === user.id) {
    return NextResponse.json({ error: 'Invalid target user' }, { status: 400 });
  }

  const userProfile = getProfile(user.id);
  const targetProfile = getProfile(targetUserId);
  if (!userProfile || !targetProfile) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
  }

  const existing = db.matches.find(
    (m) =>
      (m.user1Id === user.id && m.user2Id === targetUserId) ||
      (m.user2Id === user.id && m.user1Id === targetUserId)
  );
  if (existing) {
    return NextResponse.json({ error: 'Match already exists' }, { status: 400 });
  }

  const match = createMatch({
    user1Id: user.id,
    user2Id: targetUserId,
    matchScore: 80,
    matchType: 'complementary',
  });

  return NextResponse.json(match, { status: 201 });
}


