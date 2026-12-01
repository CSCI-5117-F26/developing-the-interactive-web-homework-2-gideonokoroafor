// src/lib/server/actions.ts
import { fail, redirect, type Action } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { db } from '#lib/mongo.server.ts';
import { auth } from './auth';

async function getUser(request: Request) {
	const session = await auth.api.getSession({ headers: request.headers });
	return session?.user ?? null;
}

function toObjectId(id: string | null | undefined) {
	return id && ObjectId.isValid(id) ? new ObjectId(id) : null;
}

export const createTodo: Action = async ({ request, params }) => {
	const user = await getUser(request);
	if (!user) return fail(401, { error: 'User not found' });

	const data = await request.formData();
	const text = data.get('text')?.toString().trim();
	const categoryId = toObjectId(data.get('categoryId')?.toString().trim() || params.category);

	if (!text) return fail(400, { error: 'Task field is required' });

	await db.collection('todos').insertOne({
		text,
		completed: false,
		userId: user.id,
		categoryId,
		createdAt: new Date()
	});

	return { success: true };
};

export const deleteTodo: Action = async ({ request }) => {
	const user = await getUser(request);
	if (!user) return fail(401, { error: 'User not found' });

	const taskId = toObjectId((await request.formData()).get('id')?.toString());
	if (!taskId) return fail(404, { error: 'Task not found' });

	await db.collection('todos').deleteOne({ _id: taskId, userId: user.id });
	return { success: true };
};

export const completeTodo: Action = async ({ request }) => {
	const user = await getUser(request);
	if (!user) return fail(401, { error: 'User not found' });

	const taskId = toObjectId((await request.formData()).get('id')?.toString());
	if (!taskId) return fail(404, { error: 'Task not found' });

	const result = await db
		.collection('todos')
		.updateOne({ _id: taskId, userId: user.id, completed: false }, { $set: { completed: true } });

	if (result.matchedCount === 0) return fail(404, { error: 'Task not found' });
	return { success: true };
};

export const createCategory: Action = async ({ request }) => {
	const user = await getUser(request);
	if (!user) return fail(401, { error: 'User not found' });

	const name = (await request.formData()).get('category')?.toString().trim();
	if (!name) return fail(400, { error: 'Category name is required' });

	await db.collection('categories').insertOne({ userId: user.id, name });
	return { success: true };
};

export const deleteCategory: Action = async ({ request }) => {
	const user = await getUser(request);
	if (!user) return fail(401, { error: 'User not found' });

	const categoryId = toObjectId((await request.formData()).get('id')?.toString());
	if (!categoryId) return fail(404, { error: 'Category not found' });

	const result = await db.collection('categories').deleteOne({ _id: categoryId, userId: user.id });
	if (result.deletedCount === 0) return fail(404, { error: 'Category not found' });

	await db
		.collection('todos')
		.updateMany({ categoryId, userId: user.id }, { $set: { categoryId: null } });

	return { success: true };
};

export const updateTodo: Action = async ({ request, params }) => {
	const user = await getUser(request);
	if (!user) return fail(401, { error: 'User not found' });

	const taskId = toObjectId(params.id);
	if (!taskId) return fail(404, { error: 'Task not found' });

	const data = await request.formData();
	const text = data.get('text')?.toString().trim();
	const categoryId = toObjectId(data.get('categoryId')?.toString().trim());

	if (!text) return fail(400, { error: 'Task field is required' });

	const result = await db
		.collection('todos')
		.updateOne({ _id: taskId, userId: user.id }, { $set: { text, categoryId } });

	if (result.matchedCount === 0) return fail(404, { error: 'Task not found' });

	redirect(302, '/todos');
};