import { redirect } from '@sveltejs/kit';

const PUBLIC_ROUTES = ['/', '/sign-in', '/sign-up'] ;

export const load = async ({ locals, url }) => {
	if (!locals?.user && !PUBLIC_ROUTES.includes(url.pathname)) {
		redirect(302, '/sign-in');
	}
	return {
		loggedInUser: locals.user
	};
};
