import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '../_lib/auth';
import { db, getProfile } from '../_data/store';

export async function GET(request: NextRequest) {
  const { error, user } = requireAuth(request);
  if (!user) return error!;

  const profile = getProfile(user.id);

  const connections = db.connections.filter(
    (c) => c.user1Id === user.id || c.user2Id === user.id
  );
  const pendingMatches = db.matches.filter(
    (m) => (m.user1Id === user.id || m.user2Id === user.id) && m.status === 'pending'
  );
  const activeChallenges = db.participations.filter(
    (p) => p.userId === user.id && p.status === 'in_progress'
  );
  const interactions = db.interactions.filter((i) =>
    connections.some((c) => c.id === i.connectionId)
  );

  const recentConnections = connections
    .map((c) => {
      const otherId = c.user1Id === user.id ? c.user2Id : c.user1Id;
      const otherUser = db.users.find((u) => u.id === otherId);
      return {
        id: c.id,
        connected_at: c.connectedAt,
        other_user_name: otherUser ? `${otherUser.firstName} ${otherUser.lastName}` : 'משתמש',
        other_user_id: otherId,
      };
    })
    .slice(0, 5);

  return NextResponse.json({
    profile: profile || null,
    stats: {
      connections: connections.length,
      pendingMatches: pendingMatches.length,
      activeChallenges: activeChallenges.length,
      interactions: interactions.length,
    },
    recentConnections,
  });
}


