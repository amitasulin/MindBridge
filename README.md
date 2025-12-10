# MindBridge

פלטפורמה שמחברת בין אנשים לפי דפוסי חשיבה וסגנון פתרון בעיות.

## תכונות עיקריות

- **פרופיל חשיבה אישי**: Assessment לזיהוי סגנון חשיבה, חוזקות וחולשות
- **מערכת התאמות חכמה**: אלגוריתם שמתאים בין משתמשים לפי דפוסי חשיבה
- **אתגרי חשיבה**: משימות קבוצתיות שמקדמות שיתוף פעולה
- **דשבורד משתמש**: סקירה של חיבורים, סטטיסטיקות ואינטראקציות

## טכנולוגיות

- Next.js 14 (App Router)
- React 18
- TypeScript
- TailwindCSS
- Zustand (State Management)
- Axios

## התקנה

### דרישות מוקדמות
- Node.js 18+
- PostgreSQL 14+
- npm או yarn

### שלבי התקנה

1. **שכפל את הפרויקט**
```bash
git clone <repository-url>
cd MindBridge
```

2. **התקן תלויות**
```bash
npm run install:all
```

3. **העתק קובץ הגדרות Frontend (לא חובה ב-local)**
```bash
cp frontend/.env.example frontend/.env
```

4. **הרץ את השרת (Frontend בלבד)**
```bash
npm run dev
```

## שימוש

1. פתח את הדפדפן בכתובת: `http://localhost:3000`
2. הירשם או התחבר
3. השלם את ה-assessment ליצירת פרופיל חשיבה
4. גש לדשבורד כדי לראות התאמות מומלצות
5. שלח בקשת חיבור למשתמשים שמתאימים לך
6. השתתף באתגרי חשיבה

## מבנה הפרויקט

```
MindBridge/
├── frontend/          # Next.js frontend
│   ├── app/          # App Router pages
│   ├── lib/          # Utilities and API client
│   └── ...
└── package.json      # Root package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - הרשמה
- `POST /api/auth/login` - התחברות

### Profiles
- `GET /api/profiles/me` - קבל פרופיל נוכחי
- `POST /api/profiles/me` - צור/עדכן פרופיל
- `GET /api/profiles/:userId` - קבל פרופיל משתמש אחר

### Matches
- `GET /api/matches` - קבל התאמות מומלצות
- `POST /api/matches/:targetUserId` - שלח בקשת חיבור
- `POST /api/matches/:matchId/accept` - קבל בקשת חיבור

### Challenges
- `GET /api/challenges` - קבל רשימת אתגרים
- `POST /api/challenges` - צור אתגר חדש
- `POST /api/challenges/:id/join` - הצטרף לאתגר

### Dashboard
- `GET /api/dashboard` - קבל נתוני דשבורד

## Roadmap

### MVP ✅
- [x] הרשמה + פרופיל חשיבה בסיסי
- [x] התאמות בסיסיות בין משתמשים
- [x] דשבורד אינטראקטיבי ראשוני
- [x] אתגר חשיבה בסיסי

### V1 (בפיתוח)
- [ ] מערכת חיבור חכמה מלאה
- [ ] אתגרים קבוצתיים מתקדמים
- [ ] Learning Graph בסיסי
- [ ] דשבורד מתקדם עם סטטיסטיקות וגרפים

### V2 (עתידי)
- [ ] AI Advisor מלא ומותאם אישית
- [ ] מסלולי שיתוף פעולה ופרויקטים
- [ ] Export/Analytics מתקדמים
- [ ] הרחבת קטגוריות וסוגי חשיבה

## רישיון

ISC


