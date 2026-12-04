import { db } from "#lib/mongo.server.ts";
import { getRequestEvent } from "$app/server";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { BETTER_AUTH_SECRET, BETTER_AUTH_URL } from '$app/env/private';


export const auth = betterAuth({
    secret: BETTER_AUTH_SECRET,
    baseURL: BETTER_AUTH_URL,
    database: mongodbAdapter(db),
    emailAndPassword: { enabled: true },
    plugins: [sveltekitCookies(getRequestEvent)],
    //socialProviders:{}
});