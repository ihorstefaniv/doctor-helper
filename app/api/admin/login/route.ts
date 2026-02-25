// app/api/admin/login/route.ts
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function POST(request: Request) {
  try {
    const { password } = await request.json()
    const correctPassword = process.env.ADMIN_PASSWORD

    // Перевіряємо, чи пароль співпадає з тим, що в .env.local
    if (password === correctPassword) {
      // Ставимо захищену куку на 24 години
      cookies().set('admin_session', 'authenticated', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24, // 1 доба
        path: '/',
      })
      
      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ success: false, error: 'Невірний пароль' }, { status: 401 })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Помилка сервера' }, { status: 500 })
  }
}