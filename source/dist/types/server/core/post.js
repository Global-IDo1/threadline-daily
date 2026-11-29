import { reddit } from '@devvit/web/server';
export const createPost = async () => {
    return await reddit.submitCustomPost({
        title: 'THREADLINE // Daily conversation puzzle',
        entry: 'default',
    });
};
