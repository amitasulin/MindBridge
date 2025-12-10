'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import { useAuthStore } from '@/lib/store';

interface Match {
  userId: number;
  firstName: string;
  lastName: string;
  thinkingStyle: string;
  strengths: string[];
  weaknesses: string[];
  matchScore: number;
  matchType: string;
  existingMatch: any;
}

export default function MatchesPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
      return;
    }
    fetchMatches();
  }, [user]);

  const fetchMatches = async () => {
    try {
      const response = await api.get('/matches');
      setMatches(response.data);
    } catch (error: any) {
      if (error.response?.status === 404) {
        router.push('/profile/assessment');
      }
      console.error('Error fetching matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async (targetUserId: number) => {
    try {
      await api.post(`/matches/${targetUserId}`, {});
      alert('בקשת חיבור נשלחה בהצלחה!');
      fetchMatches();
    } catch (error: any) {
      alert(error.response?.data?.error || 'שגיאה בשליחת בקשת חיבור');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">טוען התאמות...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold text-primary-900">
            MindBridge
          </Link>
          <Link
            href="/dashboard"
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            חזרה לדשבורד
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-primary-900 mb-8">התאמות מומלצות</h1>

        {matches.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-primary-600 text-lg">לא נמצאו התאמות בשלב זה</p>
            <p className="text-primary-500 mt-2">נסה שוב מאוחר יותר</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((match) => (
              <div
                key={match.userId}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-primary-900">
                      {match.firstName} {match.lastName}
                    </h3>
                    <p className="text-sm text-primary-600 mt-1">
                      סגנון: {match.thinkingStyle}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-600">
                      {match.matchScore}%
                    </div>
                    <div className="text-xs text-primary-500">{match.matchType}</div>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-primary-700 mb-2">חוזקות:</p>
                  <div className="flex flex-wrap gap-2">
                    {match.strengths?.slice(0, 3).map((strength, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-primary-100 text-primary-800 rounded text-xs"
                      >
                        {strength}
                      </span>
                    ))}
                  </div>
                </div>

                {match.existingMatch ? (
                  <div className="text-center">
                    <span className="text-sm text-primary-600">
                      {match.existingMatch.status === 'pending' && 'בקשת חיבור ממתינה'}
                      {match.existingMatch.status === 'accepted' && 'מחובר'}
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={() => handleConnect(match.userId)}
                    className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition"
                  >
                    שלח בקשת חיבור
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


