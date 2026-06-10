'use server'

import pool from '@/lib/db';

export async function saveUser(formData: FormData) {
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  if (!username || !password) {
    return { success: false, message: "Username and password are required" };
  }

  try {
    const query = 'INSERT INTO users (username, password) VALUES ($1, $2)';
    const values = [username, password];

    await pool.query(query, values);
    return { success: true, message: "User added successfully!" };
  } catch (error) {
    console.error("Database Error:", error);
    return { success: false, message: "Failed to save user." };
  }
}