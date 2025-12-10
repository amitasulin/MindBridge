'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import { useAuthStore } from '@/lib/store';

interface Challenge {
  id: number;
  title: string;
  description: string;
  challenge_type: string;
  thinking_styles: string[];
  difficulty: string;
  duration_minutes: number;
}

export default function ChallengesPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
      return;
    }
    fetchChallenges();
  }, [user]);

  const fetchChallenges = async () => {
    try {
      const response = await api.get('/challenges');
      setChallenges(response.data);
    } catch (error) {
      console.error('Error fetching challenges:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleJoin = async (challengeId: number) => {
    try {
      await api.post(`/challenges/${challengeId}/join`);
      alert('הצטרפת לאתגר בהצלחה!');
      router.push('/dashboard');
    } catch (error: any) {
      alert(error.response?.data?.error || 'שגיאה בהצטרפות לאתגר');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">טוען אתגרים...</div>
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
        <h1 className="text-3xl font-bold text-primary-900 mb-8">אתגרי חשיבה</h1>

        {challenges.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-primary-600 text-lg">אין אתגרים זמינים בשלב זה</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {challenges.map((challenge) => (
              <div
                key={challenge.id}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition"
              >
                <h3 className="text-xl font-bold text-primary-900 mb-2">
                  {challenge.title}
                </h3>
                <p className="text-primary-600 mb-4">{challenge.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm">
                    {challenge.difficulty}
                  </span>
                  <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm">
                    {challenge.challenge_type}
                  </span>
                  {challenge.duration_minutes && (
                    <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm">
                      {challenge.duration_minutes} דקות
                    </span>
                  )}
                </div>

                {challenge.thinking_styles && challenge.thinking_styles.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm text-primary-600 mb-1">סגנונות חשיבה:</p>
                    <div className="flex flex-wrap gap-1">
                      {challenge.thinking_styles.map((style, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs"
                        >
                          {style}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => handleJoin(challenge.id)}
                  className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition"
                >
                  הצטרף לאתגר
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}



