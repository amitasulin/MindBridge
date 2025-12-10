'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const questions = [
  {
    id: 1,
    question: 'כשאתה מתמודד עם בעיה חדשה, מה הדבר הראשון שאתה עושה?',
    options: [
      { value: 'analytical', label: 'מנתח את הנתונים והעובדות' },
      { value: 'creative', label: 'חושב על פתרונות יצירתיים וחדשניים' },
      { value: 'practical', label: 'מחפש פתרון מהיר ויעיל' },
      { value: 'strategic', label: 'מתכנן את המסלול הארוך טווח' },
    ],
  },
  {
    id: 2,
    question: 'איך אתה מעדיף לעבוד בפרויקט?',
    options: [
      { value: 'systematic', label: 'עם תהליך מובנה ושלבים ברורים' },
      { value: 'intuitive', label: 'לפי תחושה וזרימה טבעית' },
      { value: 'logical', label: 'עם היגיון ברור וסדר' },
      { value: 'innovative', label: 'לנסות גישות חדשות ולא שגרתיות' },
    ],
  },
  {
    id: 3,
    question: 'מה הכי חשוב לך בקבלת החלטות?',
    options: [
      { value: 'analytical', label: 'נתונים ומידע מדויק' },
      { value: 'creative', label: 'אפשרויות חדשות ויצירתיות' },
      { value: 'practical', label: 'תוצאות מעשיות ומיידיות' },
      { value: 'strategic', label: 'השפעה ארוכת טווח' },
    ],
  },
  {
    id: 4,
    question: 'איך אתה לומד הכי טוב?',
    options: [
      { value: 'logical', label: 'עם מבנה לוגי וסדר' },
      { value: 'intuitive', label: 'דרך התנסות ותחושה' },
      { value: 'systematic', label: 'עם תכנית לימודים מובנית' },
      { value: 'innovative', label: 'דרך ניסוי וטעייה' },
    ],
  },
  {
    id: 5,
    question: 'מה החוזקה הגדולה שלך?',
    options: [
      { value: 'analytical', label: 'ניתוח מעמיק ופרטים' },
      { value: 'creative', label: 'יצירתיות וחשיבה מחוץ לקופסה' },
      { value: 'practical', label: 'יישום מעשי ויעילות' },
      { value: 'strategic', label: 'ראייה ארוכת טווח ותכנון' },
    ],
  },
];

export default function AssessmentPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [strengths, setStrengths] = useState<string[]>([]);
  const [weaknesses, setWeaknesses] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateThinkingStyle = (): string => {
    const styleCounts: Record<string, number> = {};
    Object.values(answers).forEach((style) => {
      styleCounts[style] = (styleCounts[style] || 0) + 1;
    });
    return Object.entries(styleCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'analytical';
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const thinkingStyle = calculateThinkingStyle();
      const profileData = {
        thinkingStyle,
        strengths: strengths.length > 0 ? strengths : ['חשיבה אנליטית', 'פתרון בעיות'],
        weaknesses: weaknesses.length > 0 ? weaknesses : ['תכנון ארוך טווח'],
        insights: `סגנון חשיבה: ${thinkingStyle}`,
        assessmentData: answers,
      };

      await api.post('/profiles/me', profileData);
      router.push('/dashboard');
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('שגיאה בשמירת הפרופיל');
    } finally {
      setLoading(false);
    }
  };

  const isComplete = Object.keys(answers).length === questions.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold text-center text-primary-900 mb-8">
            Assessment - פרופיל חשיבה
          </h1>

          <div className="mb-6">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-primary-600">
                שאלה {currentQuestion + 1} מתוך {questions.length}
              </span>
              <span className="text-sm text-primary-600">
                {Math.round((Object.keys(answers).length / questions.length) * 100)}% הושלם
              </span>
            </div>
            <div className="w-full bg-primary-200 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all"
                style={{ width: `${(Object.keys(answers).length / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-primary-800 mb-6">
              {questions[currentQuestion].question}
            </h2>
            <div className="space-y-3">
              {questions[currentQuestion].options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className={`w-full text-right p-4 rounded-lg border-2 transition ${
                    answers[questions[currentQuestion].id] === option.value
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-primary-200 hover:border-primary-400'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {currentQuestion === questions.length - 1 && isComplete && (
            <div className="mb-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-primary-700 mb-2">
                  חוזקות (הפרד בפסיקים)
                </label>
                <input
                  type="text"
                  value={strengths.join(', ')}
                  onChange={(e) => setStrengths(e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                  placeholder="לדוגמה: ניתוח, יצירתיות, פתרון בעיות"
                  className="w-full px-4 py-2 border border-primary-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary-700 mb-2">
                  חולשות (הפרד בפסיקים)
                </label>
                <input
                  type="text"
                  value={weaknesses.join(', ')}
                  onChange={(e) => setWeaknesses(e.target.value.split(',').map(s => s.trim()).filter(Boolean))}
                  placeholder="לדוגמה: תכנון ארוך טווח, פרטים"
                  className="w-full px-4 py-2 border border-primary-300 rounded-lg"
                />
              </div>
            </div>
          )}

          <div className="flex justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="px-6 py-2 bg-primary-200 text-primary-800 rounded-lg hover:bg-primary-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              קודם
            </button>
            {currentQuestion < questions.length - 1 ? (
              <button
                onClick={handleNext}
                disabled={!answers[questions[currentQuestion].id]}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                הבא
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!isComplete || loading}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'שומר...' : 'סיום ושמירה'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}



