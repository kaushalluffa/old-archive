import { createSessionClient, SESSION_COOKIE } from '@/server/appwrite.js';
import { redirect } from '@sveltejs/kit';

export const actions = {
	logout: async (event) => {
		try {
			const { account } = createSessionClient(event);
			await account.deleteSession({ sessionId: 'current' });
		} catch (error) {
			console.error('Failed to delete session:', error);
		}
		event.cookies.delete(SESSION_COOKIE, { path: '/' });
		redirect(302, '/sign-in');
	}
};
