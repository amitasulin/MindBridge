import { NextRequest, NextResponse } from 'next/server';
import { db } from '../../_data/store';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  if (!id) return NextResponse.json({ error: 'Invalid id' }, { status: 400 });
  const challenge = db.challenges.find((c) => c.id === id);
  if (!challenge) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(challenge);
}


