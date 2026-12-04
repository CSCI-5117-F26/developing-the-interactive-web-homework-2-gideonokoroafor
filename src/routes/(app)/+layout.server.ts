import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';
import { auth } from '#lib/server/auth.ts';
import { db } from '#lib/mongo.server.ts';

export const load: LayoutServerLoad = async ({ request }) => {
    const session = await auth.api.getSession({
        headers: request.headers
    });

    if (!session) {
        redirect(303, '/signin');
    }

    const userID = session.user.id
    const categories = await db.collection('categories').find({userId: userID}).toArray()

    return {
        user: session.user,
        categories: categories.map((category) =>({
            id: category._id.toString(),
            name: category.name,
        }))
    };
};

