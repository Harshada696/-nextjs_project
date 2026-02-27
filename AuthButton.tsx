import Link from 'next/link';
import { Button } from '../ui';
import { createClient } from '@/lib/supabase/server';
import { LogoutButton } from './LogoutButton';

export async function AuthButton() {
	const supabase = await createClient();

	const { data } = await supabase.auth.getClaims();

	const user = data?.claims;

	return user ? (
		<div className="flex items-center gap-4">
			Hey, {user.email}!
			<LogoutButton />
		</div>
	) : (
		<div className="flex gap-2">
			<Button size="sm">
				<Link href="/auth/login">Sign in</Link>
			</Button>
			<Button size="sm">
				<Link href="/auth/sign-up">Sign up</Link>
			</Button>
		</div>
	);
}
