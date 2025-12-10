import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-primary-900 mb-4">
            MindBridge
          </h1>
          <p className="text-xl text-primary-700 mb-8 max-w-2xl mx-auto">
            פלטפורמה שמחברת בין אנשים לפי דפוסי חשיבה וסגנון פתרון בעיות
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/auth/register"
              className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
            >
              הרשמה
            </Link>
            <Link
              href="/auth/login"
              className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold border-2 border-primary-600 hover:bg-primary-50 transition"
            >
              התחברות
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-primary-800 mb-3">
              פרופיל חשיבה אישי
            </h2>
            <p className="text-primary-600">
              גלה את סגנון החשיבה שלך, חוזקות וחולשות דרך assessment מותאם
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-primary-800 mb-3">
              התאמות חכמות
            </h2>
            <p className="text-primary-600">
              מצא אנשים עם דפוסי חשיבה משלימים או דומים לשיתוף פעולה משמעותי
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-primary-800 mb-3">
              אתגרי חשיבה
            </h2>
            <p className="text-primary-600">
              השתתף באתגרים קבוצתיים שמקדמים יצירתיות ושיתוף פעולה
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}



