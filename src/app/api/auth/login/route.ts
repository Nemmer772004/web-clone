import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

import { findUserByEmail, toPublicUser } from '@/lib/db/users';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      return NextResponse.json({ message: 'Dữ liệu không hợp lệ', errors }, { status: 400 });
    }

    const { email, password } = parsed.data;
    const user = await findUserByEmail(email);

    if (!user) {
      return NextResponse.json({ message: 'Email hoặc mật khẩu không đúng.' }, { status: 401 });
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      return NextResponse.json({ message: 'Email hoặc mật khẩu không đúng.' }, { status: 401 });
    }

    return NextResponse.json({
      message: 'Đăng nhập thành công',
      user: toPublicUser(user),
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ message: 'Không thể đăng nhập.' }, { status: 500 });
  }
}
