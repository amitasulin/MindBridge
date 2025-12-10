import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '../../../_lib/auth';
import { acceptMatch, db } from '../../../_data/store';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { error, user } = requireAuth(request);
  if (!user) return error!;

  const matchId = Number(params.id);
  if (!matchId) return NextResponse.json({ error: 'Invalid match id' }, { status: 400 });

  const match = db.matches.find(
    (m) => m.id === matchId && (m.user1Id === user.id || m.user2Id === user.id)
  );
  if (!match) return NextResponse.json({ error: 'Match not found' }, { status: 404 });

  const result = acceptMatch(matchId);
  if (!result) return NextResponse.json({ error: 'Match not found' }, { status: 404 });

  return NextResponse.json(result.connection);
}

