<script lang="ts">
	import { authClient } from '#lib/auth-client.ts';
	import Sidebar from '#lib/components/sidebar.svelte';
	import { goto } from '$app/navigation';
	import '../layout.css';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

    async function handleLogout() {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    goto("/signin"); // redirect to login page
                },
            },
        });
    }
</script>

<div class="flex min-h-dvh flex-col md:flex-row">
    <Sidebar name={data.user.name} email={data.user.email} onLogout={handleLogout}/>

    <main class="min-w-0 flex-1 p-6 md:p-10">
        {@render children()}
    </main>
</div>