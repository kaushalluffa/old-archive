// See https://svelte.dev/docs/kit/types#app.d.ts

import type { DBUser } from '@/types';

// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			user: DBUser | undefined;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
	namespace NodeJS {
		interface ProcessEnv {
			NODE_ENV?: 'development' | 'production' | 'test';
			PUBLIC_APPWRITE_ENDPOINT: string;
			PUBLIC_APPWRITE_PROJECT_ID: string;
			DATABASE_ID: string;
			USERS_TABLE_ID: string;
			EXPENSES_TABLE_ID: string;
			GROUPS_TABLE_ID: string;
			SETTLEMENTS_TABLE_ID: string;
			CONTACTS_TABLE_ID: string;
			PUBLIC_BUCKET_AVATARS: string;
			PUBLIC_BUCKET_RECEIPTS: string;
			APPWRITE_KEY: string;
		}
	}
}

export {};
