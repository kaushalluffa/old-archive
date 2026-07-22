import { DATABASE_ID, USERS_TABLE_ID } from '$env/static/private';
import { createSessionClient } from '@/server/appwrite';
import type { DBUser } from '@/types';

export async function handle({ event, resolve }) {
	try {
		const { account, databases } = createSessionClient(event);
		const authUser = await account.get();
		const dbUser = await databases.getRow({
			databaseId: DATABASE_ID,
			tableId: USERS_TABLE_ID,
			rowId: authUser.$id
		});

		event.locals.user = dbUser as unknown as DBUser;
	} catch {
		event.locals.user = undefined;
	}

	return resolve(event);
}
