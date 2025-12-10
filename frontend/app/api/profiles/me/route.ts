import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '../../_lib/auth';
import { getProfile, ThinkingStyle, upsertProfile } from '../../_data/store';

type ProfileBody = {
  thinkingStyle: ThinkingStyle;
  strengths: string[];
  weaknesses: string[];
  insights?: string;
  assessmentData?: Record<string, unknown>;
};

export async function GET(request: NextRequest) {
  const { error, user } = requireAuth(request);
  if (!user) return error!;

  const profile = getProfile(user.id);
  if (!profile) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
  }
  return NextResponse.json(profile);
}

export async function POST(request: NextRequest) {
  const { error, user } = requireAuth(request);
  if (!user) return error!;

  try {
    const body = (await request.json()) as ProfileBody;
    if (!body?.thinkingStyle) {
      return NextResponse.json({ error: 'thinkingStyle is required' }, { status: 400 });
    }

    const profile = upsertProfile({
      userId: user.id,
      thinkingStyle: body.thinkingStyle,
      strengths: body.strengths || [],
      weaknesses: body.weaknesses || [],
      insights: body.insights,
      assessmentData: body.assessmentData,
    });

    return NextResponse.json(profile);
  } catch (e) {
    console.error('Profile save error', e);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}


