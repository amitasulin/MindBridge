import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '../_lib/auth';
import { db, getProfile } from '../_data/store';

function calculateMatchScore(profile1: any, profile2: any): { score: number; type: string } {
  let score = 0;
  const complementaryPairs: Record<string, string[]> = {
    analytical: ['creative', 'intuitive'],
    creative: ['analytical', 'systematic'],
    practical: ['strategic', 'innovative'],
    strategic: ['practical', 'logical'],
    intuitive: ['analytical', 'logical'],
    logical: ['creative', 'intuitive'],
    innovative: ['systematic', 'practical'],
    systematic: ['creative', 'innovative'],
  };

  const style1 = profile1.thinkingStyle || profile1.thinking_style;
  const style2 = profile2.thinkingStyle || profile2.thinking_style;

  if (complementaryPairs[style1]?.includes(style2)) score += 40;
  else if (style1 === style2) score += 20;
  else score += 10;

  const strengths1 = new Set(profile1.strengths || []);
  const weaknesses2 = new Set(profile2.weaknesses || []);
  const strengths2 = new Set(profile2.strengths || []);
  const weaknesses1 = new Set(profile1.weaknesses || []);

  const complement1 = Array.from(strengths1).filter((s) => weaknesses2.has(s)).length;
  const complement2 = Array.from(strengths2).filter((s) => weaknesses1.has(s)).length;
  score += Math.min(30, (complement1 + complement2) * 5);

  score += 30; // base
  const matchScore = Math.min(100, Math.round(score));
  const matchType = matchScore >= 70 ? 'complementary' : matchScore >= 50 ? 'similar' : 'different';
  return { score: matchScore, type: matchType };
}

export async function GET(request: NextRequest) {
  const { error, user } = requireAuth(request);
  if (!user) return error!;

  const userProfile = getProfile(user.id);
  if (!userProfile) {
    return NextResponse.json({ error: 'Please complete your thinking profile first' }, { status: 404 });
  }

  const matches = db.profiles
    .filter((p) => p.userId !== user.id)
    .map((p) => {
      const { score, type } = calculateMatchScore(userProfile, p);
      const existing = db.matches.find(
        (m) =>
          (m.user1Id === user.id && m.user2Id === p.userId) ||
          (m.user2Id === user.id && m.user1Id === p.userId)
      );
      return {
        userId: p.userId,
        thinkingStyle: p.thinkingStyle,
        strengths: p.strengths,
        weaknesses: p.weaknesses,
        matchScore: score,
        matchType: type,
        existingMatch: existing || null,
        firstName: db.users.find((u) => u.id === p.userId)?.firstName || 'משתמש',
        lastName: db.users.find((u) => u.id === p.userId)?.lastName || '',
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);

  return NextResponse.json(matches);
}


