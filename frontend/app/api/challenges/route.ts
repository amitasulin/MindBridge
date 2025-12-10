import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '../_lib/auth';
import { createChallenge, db } from '../_data/store';

export async function GET() {
  return NextResponse.json(db.challenges);
}

export async function POST(request: NextRequest) {
  const { error, user } = requireAuth(request);
  if (!user) return error!;

  try {
    const body = await request.json();
    const { title, description, challengeType, thinkingStyles, difficulty, durationMinutes } = body || {};
    if (!title || !challengeType || !difficulty) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const challenge = createChallenge({
      title,
      description,
      challengeType,
      thinkingStyles: thinkingStyles || [],
      difficulty,
      durationMinutes,
      createdBy: user.id,
    });

    return NextResponse.json(challenge, { status: 201 });
  } catch (e) {
    console.error('Challenge create error', e);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}


