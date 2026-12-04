import { error, redirect, type Actions } from "@sveltejs/kit";
import { auth } from "#lib/server/auth.ts";
import { db } from "#lib/mongo.server.ts";
import type { PageServerLoad } from "./$types";
import { ObjectId } from "mongodb";
import { updateTodo, createCategory, deleteCategory } from "#lib/server/actions.ts";

export const load: PageServerLoad = async ({ request, params }) => {
    const session = await auth.api.getSession({
        headers: request.headers
    })
    if(!session) {
        redirect(302, '/signin')
    } 
    const userID = session.user.id
    const todoId = params.id
    const task = await db.collection('todos').findOne({_id: new ObjectId(todoId), userId: userID})

    if(!task){
        return error(404, 'Task not found')
    }

    return {
        task: {
            id: task._id.toString(),
            text: task.text as string,
            categoryId: task.categoryId?.toString() ?? "",
            completed: task.completed as boolean
        }
    }
}

export const actions: Actions = {
	updateTask: updateTodo,
    createCategory,
    deleteCategory
};

