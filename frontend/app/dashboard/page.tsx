'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';
import { useAuthStore } from '@/lib/store';

interface DashboardData {
  profile: any;
  stats: {
    connections: number;
    pendingMatches: number;
    activeChallenges: number;
    interactions: number;
  };
  recentConnections: any[];
}

export default function DashboardPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
      return;
    }

    fetchDashboard();
  }, [user]);

  const fetchDashboard = async () => {
    try {
      const response = await api.get('/dashboard');
      setData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">טוען...</div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary-900">MindBridge</h1>
          <div className="flex gap-4 items-center">
            <span className="text-primary-700">
              {user?.firstName} {user?.lastName}
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              התנתק
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {!data.profile && (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-6">
            <p className="mb-2">עדיין לא יצרת פרופיל חשיבה!</p>
            <Link
              href="/profile/assessment"
              className="text-yellow-800 font-semibold hover:underline"
            >
              התחל assessment עכשיו →
            </Link>
          </div>
        )}

        {data.profile && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-primary-900 mb-4">פרופיל החשיבה שלך</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-primary-600 mb-1">סגנון חשיבה</p>
                <p className="text-lg font-semibold text-primary-800">
                  {data.profile.thinking_style}
                </p>
              </div>
              <div>
                <p className="text-sm text-primary-600 mb-1">חוזקות</p>
                <div className="flex flex-wrap gap-2">
                  {data.profile.strengths?.map((s: string, i: number) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-sm text-primary-600 mb-2">חיבורים</h3>
            <p className="text-3xl font-bold text-primary-900">{data.stats.connections}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-sm text-primary-600 mb-2">התאמות ממתינות</h3>
            <p className="text-3xl font-bold text-primary-900">{data.stats.pendingMatches}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-sm text-primary-600 mb-2">אתגרים פעילים</h3>
            <p className="text-3xl font-bold text-primary-900">{data.stats.activeChallenges}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-sm text-primary-600 mb-2">אינטראקציות</h3>
            <p className="text-3xl font-bold text-primary-900">{data.stats.interactions}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-primary-900 mb-4">פעולות מהירות</h2>
            <div className="space-y-3">
              <Link
                href="/matches"
                className="block w-full text-right px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
              >
                מצא התאמות חדשות
              </Link>
              <Link
                href="/challenges"
                className="block w-full text-right px-4 py-3 bg-primary-200 text-primary-800 rounded-lg hover:bg-primary-300 transition"
              >
                אתגרי חשיבה
              </Link>
              {!data.profile && (
                <Link
                  href="/profile/assessment"
                  className="block w-full text-right px-4 py-3 bg-primary-200 text-primary-800 rounded-lg hover:bg-primary-300 transition"
                >
                  השלם פרופיל חשיבה
                </Link>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-primary-900 mb-4">חיבורים אחרונים</h2>
            {data.recentConnections.length === 0 ? (
              <p className="text-primary-600">אין חיבורים עדיין</p>
            ) : (
              <div className="space-y-3">
                {data.recentConnections.map((conn) => (
                  <div
                    key={conn.id}
                    className="p-3 bg-primary-50 rounded-lg border border-primary-200"
                  >
                    <p className="font-semibold text-primary-800">{conn.other_user_name}</p>
                    <p className="text-sm text-primary-600">
                      התחבר ב-{new Date(conn.connected_at).toLocaleDateString('he-IL')}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}



