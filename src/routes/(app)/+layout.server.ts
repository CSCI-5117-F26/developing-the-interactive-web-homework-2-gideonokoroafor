import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';
import { auth } from '#lib/server/auth.ts';

export const load: LayoutServerLoad = async ({ request }) => {
    const session = await auth.api.getSession({
        headers: request.headers
    });

    if (!session) {
        redirect(303, '/signin');
    }

    return {
        user: {
            id: session.user.id,
            name: session.user.name,
            email: session.user.email
        }
    };
};