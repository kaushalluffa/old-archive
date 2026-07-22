import { createAdminClient, SESSION_COOKIE } from '@/server/appwrite.js';
import { redirect } from '@sveltejs/kit';

export const actions = {
	signin: async (event) => {
		const formData = await event.request.formData();
		const email = formData.get('email') as string;
		const password = formData.get('password') as string;
		const { account } = createAdminClient();
		const session = await account.createEmailPasswordSession({ email, password });

		event.cookies.set(SESSION_COOKIE, session.secret, {
			sameSite: 'strict',
			expires: new Date(session.expire),
			secure: process.env.NODE_ENV === 'production',
			path: '/'
		});

		redirect(302, '/');
	}
};
