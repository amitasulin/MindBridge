# מדריך התקנה - MindBridge

## דרישות מוקדמות

1. **Node.js** - גרסה 18 ומעלה
   ```bash
   node --version
   ```

2. **npm** או **yarn**

## שלבי התקנה

### 1. התקנת תלויות

```bash
# התקן את כל התלויות (root + frontend)
npm run install:all
```

או בנפרד:
```bash
npm install
cd frontend && npm install
```

### 2. הגדרת Frontend

העתק את קובץ ההגדרות:
```bash
cp frontend/.env.example frontend/.env
```

ערוך את `frontend/.env` אם צריך:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 3. הרצת השרת

```bash
npm run dev
```

## בדיקת ההתקנה

1. פתח את הדפדפן בכתובת: http://localhost:3000
2. תראה את דף הבית של MindBridge
3. לחץ על "הרשמה" ויצור חשבון חדש
4. לאחר ההרשמה, תועבר ל-assessment
5. השלם את ה-assessment ליצירת פרופיל חשיבה
6. גש לדשבורד כדי לראות התאמות

## פתרון בעיות

### שגיאת Port כבר בשימוש
- שנה את ה-PORT ב-`backend/.env`
- עדכן את `NEXT_PUBLIC_API_URL` ב-`frontend/.env` בהתאם

### שגיאת CORS
- ודא שה-backend רץ על הפורט הנכון
- בדוק ש-`NEXT_PUBLIC_API_URL` ב-frontend מצביע לכתובת הנכונה

## פיתוח נוסף

### בניית Production
```bash
npm run build
```

### הרצת Production
```bash
cd frontend
npm start
```

## מבנה הקבצים

```
MindBridge/
├── frontend/              # Next.js Frontend
│   ├── app/              # Pages (App Router)
│   ├── components/       # React Components
│   ├── lib/              # Utilities & API
│   └── ...
└── ...
```

## תמיכה

אם נתקלת בבעיות, בדוק:
1. שגיאות בקונסול (frontend)
2. קובצי `.env` מוגדרים נכון


