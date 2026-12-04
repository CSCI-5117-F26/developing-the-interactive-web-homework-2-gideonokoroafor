import { redirect } from "@sveltejs/kit";
import type { PageServerLoad, Actions } from "./$types";
import { auth } from "#lib/server/auth.ts";
import { db } from "#lib/mongo.server.ts";
import { createTodo, deleteTodo, completeTodo, createCategory, deleteCategory } from "#lib/server/actions.ts";

export const load: PageServerLoad = async ({ request }) => {
    const session = await auth.api.getSession({
        headers: request.headers
    })
    if(!session) {
        redirect(302, '/signin')
    } 
    const userID = session.user.id
    const todos = await db.collection('todos').find({userId: userID, completed: false }).sort({createdAt: -1}).toArray()

    return {
        todos: todos.map((todo) =>({
            id: todo._id.toString(),
            text: todo.text as string,
            completed: todo.completed as boolean,
            createdAt: todo.createdAt as Date,
            categoryId: todo.categoryId?.toString() ?? null
        }))
    }
}

export const actions: Actions = {
	create: createTodo,
	delete: deleteTodo,
	isCompleted: completeTodo,
	createCategory,
	deleteCategory
};
