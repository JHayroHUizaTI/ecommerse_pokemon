import { NextResponse } from 'next/server';
import getDb from '@/app/(general)/api/db';

export async function GET() {
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return NextResponse.json({ message: 'Conexión a MongoDB Cluster0 exitosa!' });
  } catch (error) {
    return NextResponse.json({ error: 'Error al conectar a la DB: ' + error.message }, { status: 500 });
  }
}