import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '../../../_lib/auth';
import { db, joinChallenge } from '../../../_data/store';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { error, user } = requireAuth(request);
  if (!user) return error!;

  const challengeId = Number(params.id);
  if (!challengeId) return NextResponse.json({ error: 'Invalid challenge id' }, { status: 400 });

  const challenge = db.challenges.find((c) => c.id === challengeId);
  if (!challenge) return NextResponse.json({ error: 'Challenge not found' }, { status: 404 });

  const participation = joinChallenge(challengeId, user.id);
  return NextResponse.json(participation, { status: 201 });
}


