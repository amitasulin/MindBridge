import { NextRequest, NextResponse } from 'next/server';
import { createToken } from '../../_lib/auth';
import { createUser, findUserByEmail, toClientUser } from '../../_data/store';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, firstName, lastName } = body || {};

    if (!email || !password || !firstName || !lastName) {
      return NextResponse.json(
        { error: 'כל השדות נדרשים' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'הסיסמה חייבת להכיל לפחות 6 תווים' },
        { status: 400 }
      );
    }

    if (findUserByEmail(email)) {
      return NextResponse.json(
        { error: 'משתמש עם אימייל זה כבר קיים' },
        { status: 400 }
      );
    }

    const user = createUser({ email, password, firstName, lastName });
    const token = createToken(user.id);

    return NextResponse.json({ user: toClientUser(user), token });
  } catch (error) {
    console.error('Register error', error);
    return NextResponse.json(
      { error: 'שגיאה פנימית בשרת' },
      { status: 500 }
    );
  }
}

