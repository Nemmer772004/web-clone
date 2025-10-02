import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

import { createUser, findUserByEmail, toPublicUser } from '@/lib/db/users';

const registerSchema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      const errors = parsed.error.flatten().fieldErrors;
      return NextResponse.json({ message: 'Dữ liệu không hợp lệ', errors }, { status: 400 });
    }

    const { fullName, email, password } = parsed.data;
    const existing = await findUserByEmail(email);

    if (existing) {
      return NextResponse.json({ message: 'Email đã được sử dụng.' }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await createUser({ fullName, email, passwordHash });

    return NextResponse.json(
      {
        message: 'Đăng ký thành công',
        user: toPublicUser(user),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json({ message: 'Không thể đăng ký tài khoản.' }, { status: 500 });
  }
}
