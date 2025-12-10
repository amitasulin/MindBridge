import { NextRequest, NextResponse } from 'next/server';
import { getProfile } from '../../_data/store';

export async function GET(
  _request: NextRequest,
  { params }: { params: { userId: string } }
) {
  const userId = Number(params.userId);
  if (!userId) {
    return NextResponse.json({ error: 'Invalid user id' }, { status: 400 });
  }

  const profile = getProfile(userId);
  if (!profile) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
  }

  return NextResponse.json(profile);
}


