import { PUBLIC_APPWRITE_ENDPOINT, PUBLIC_APPWRITE_PROJECT_ID } from '$env/static/public';
import { APPWRITE_KEY } from '$env/static/private';

import type { RequestEvent } from '@sveltejs/kit';
import { Account, Client, TablesDB, Users } from 'node-appwrite';

export const SESSION_COOKIE = 'splitwise-clone-session';

export function createAdminClient() {
	const client = new Client()
		.setEndpoint(PUBLIC_APPWRITE_ENDPOINT)
		.setProject(PUBLIC_APPWRITE_PROJECT_ID)
		.setKey(APPWRITE_KEY);

	return {
		get account() {
			return new Account(client);
		},
		get databases() {
			return new TablesDB(client);
		},
		get users() {
			return new Users(client);
		}
	};
}

export function createSessionClient(event: RequestEvent) {
	const client = new Client()
		.setEndpoint(PUBLIC_APPWRITE_ENDPOINT)
		.setProject(PUBLIC_APPWRITE_PROJECT_ID);

	const session = event.cookies.get(SESSION_COOKIE);
	if (!session) {
		throw new Error('No user session');
	}
	client.setSession(session);
	return {
		get account() {
			return new Account(client);
		},
		get databases() {
			return new TablesDB(client);
		}
	};
}
