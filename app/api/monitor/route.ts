import { NextResponse } from 'next/server';
import { factCheck } from '../../../lib/factCheck';
import { posts } from '../../../lib/posts';

export async function POST() {
  // Simulate monitoring: process existing posts
  for (let post of posts) {
    if (!post.response) {
      post.response = await factCheck(post.text);
    }
  }
  return NextResponse.json({ message: 'Monitoring started and posts processed.' });
}

export async function GET() {
  return NextResponse.json(posts);
}