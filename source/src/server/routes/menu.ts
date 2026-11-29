import { Hono } from 'hono';
import type { UiResponse } from '@devvit/web/shared';
import { context } from '@devvit/web/server';
import { createPost } from '../core/post';

export const menu = new Hono();

menu.post('/post-create', async () => {
  try {
    const post = await createPost();
    return new Response(JSON.stringify({
      navigateTo: `https://reddit.com/r/${context.subredditName}/comments/${post.id}`,
    } satisfies UiResponse), { headers: { 'content-type': 'application/json' } });
  } catch (error) {
    console.error('Threadline post creation failed:', error);
    return new Response(JSON.stringify({ showToast: 'Could not create today\'s Threadline post.' } satisfies UiResponse), {
      status: 400, headers: { 'content-type': 'application/json' },
    });
  }
});
