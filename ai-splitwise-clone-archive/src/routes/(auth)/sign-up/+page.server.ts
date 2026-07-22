import { DATABASE_ID, USERS_TABLE_ID } from '$env/static/private';
import { createAdminClient, SESSION_COOKIE } from '@/server/appwrite';
import { redirect } from '@sveltejs/kit';
import { ID } from 'node-appwrite';

export const actions = {
	signup: async ({ request, cookies }) => {
		const formData = await request.formData();
		const email = formData.get('email') as string;
		const password = formData.get('password') as string;
		const name = formData.get('name') as string;
		const { account, databases, users } = createAdminClient();
		let authUser;
		try {
			authUser = await account.create({ userId: ID.unique(), email, password, name });
			await databases.createRow({
				databaseId: DATABASE_ID,
				tableId: USERS_TABLE_ID,
				rowId: authUser.$id,
				data: { email, name }
			});
			const session = await account.createEmailPasswordSession({ email, password });
			cookies.set(SESSION_COOKIE, session.secret, {
				sameSite: 'strict',
				expires: new Date(session.expire),
				secure: process.env.NODE_ENV === 'production',
				path: '/'
			});
		} catch (error) {
			if (authUser) {
				try {
					await databases.deleteRow({
						databaseId: DATABASE_ID,
						tableId: USERS_TABLE_ID,
						rowId: authUser.$id
					});
					await users.delete({ userId: authUser.$id });
				} catch (deleteError) {
					console.error('Failed to rollback account creation:', deleteError);
				}
			}
			console.error('Signup error:', error instanceof Error ? error.message : 'Unknown error');
			return { success: false, message: 'Signup failed. Please try again.' };
		}

		redirect(302, '/');
	}
};
