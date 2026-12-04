import { db } from "#lib/mongo.server.ts"
import { auth } from "#lib/server/auth.ts"
import { error, redirect, type Actions } from "@sveltejs/kit"
import type { PageServerLoad } from "./$types"
import { ObjectId } from "mongodb"
import { completeTodo, createCategory, createTodo, deleteCategory, deleteTodo } from "#lib/server/actions.ts"

export const load: PageServerLoad = async ({ request, params }) => {
    const session = await auth.api.getSession({
        headers: request.headers
    })
    if(!session) {
        redirect(302, '/signin')
    } 
    const userID = session.user.id
    const categoryId = params.category
    const category = await db.collection('categories').findOne({_id: new ObjectId(categoryId), userId: userID });

    if(!category){ return error(404, 'Category not found') }

    const todos = await db.collection('todos').find({userId: userID, categoryId: new ObjectId(categoryId), completed: true }).sort({createdAt: -1}).toArray()

    return {
        category: {
            id: category._id.toString(),
            name: category.name as string
        },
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