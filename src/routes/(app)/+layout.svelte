<script lang="ts">
	import { authClient } from "#lib/auth-client.ts";
	import Sidebar from "#lib/components/sidebar.svelte";
	import { goto } from "$app/navigation";
	import type { LayoutProps } from "./$types";
    import 'bulma/css/bulma.min.css';
    import '../layout.css';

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

<div class="app-layout">
    <Sidebar
        name={data.user.name}
        email={data.user.email}
        categories={data.categories}
        createAction="?/createCategory"
        deleteAction="?/deleteCategory"
        onLogout={handleLogout}
    />

    <main class="main-content">
        {@render children()}
    </main>
</div>

<style>
    .app-layout {
        display: flex;
        min-height: 100dvh;
    }

    .main-content {
        flex: 1;
        min-width: 0;
        padding: var(--space-xl);
    }
</style>