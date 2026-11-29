<script lang="ts">
    import { page } from '$app/state';

    let { name, email, onLogout }: {
        name: string;
        email: string;
        onLogout: () => Promise<void>;
    } = $props();
    
    let open = $state(false);
    let addingCategories = $state(false)
    let categories = $state<string[]>([]);

    const links = [
        { href: '/todos', label: 'All To-Dos' },
        { href: '/done', label: 'Done' }
    ];
    
</script>



<aside
    class="sticky top-0 z-50 w-full shrink-0 self-start
        bg-neutral-900 text-white
        md:flex md:h-dvh md:w-[230px] md:flex-col
        md:overflow-y-auto md:p-6"
>
    <!-- Account -->
    <div class="flex shrink-0 items-center justify-between p-4 md:p-0">
        <div>
            <p class="font-semibold">{name}</p>
            <p class="text-sm text-neutral-400">{email}</p>
        </div>

        <button
            type="button"
            class="md:hidden"
            onclick={() => open = !open}
            aria-expanded={open}
            aria-controls="sidebar-menu"
        >
            {open ? 'Close' : 'Menu'}
        </button>
    </div>

    <!-- Mobile backdrop -->
    {#if open}
        <button
            type="button"
            aria-label="Close navigation"
            class="fixed inset-0 top-16 bg-black/50 md:hidden"
            onclick={() => open = false}
        ></button>
    {/if}

    <!-- Sidebar menu -->
    <div
        id="sidebar-menu"
        class="{open ? 'flex' : 'hidden'}
            fixed right-0 top-16
            max-h-[calc(100dvh-4rem)]
            w-[72%] max-w-[280px]
            flex-col gap-6 overflow-y-auto
            rounded-l-xl bg-neutral-900 p-4
            md:static md:mt-8 md:flex md:min-h-0
            md:max-h-none md:w-full md:max-w-none
            md:flex-1 md:rounded-none md:p-0"
    >
        <!-- Navigation -->
        <nav class="flex shrink-0 flex-col gap-2">
            {#each links as link}
                <a
                    href={link.href}
                    onclick={() => open = false}
                    class="rounded-lg px-3 py-2 hover:bg-neutral-800"
                    class:bg-neutral-800={page.url.pathname === link.href}
                    aria-current={page.url.pathname === link.href
                        ? 'page'
                        : undefined}
                >
                    {link.label}
                </a>
            {/each}
        </nav>

        <!-- Categories -->
        <section class="flex min-h-0 flex-col gap-3">
            <div class="flex shrink-0 items-center justify-between">
                <h2 class="text-sm font-medium">Categories</h2>

                <button onclick={() => addingCategories = !addingCategories} type="button" aria-label="Add category">
                    +
                </button>
            </div>

            {#if addingCategories}
                <form method="POST" action="?/todos?/createCategory">
                    <input type="text" name="text" placeholder="add category" required />
                    <button type="button">Cancel</button>
                    <button type="submit">Add</button>
                </form>
            {/if}

            <div class="max-h-48 overflow-y-auto">
                {#each categories as category}
                    <p class="truncate rounded-lg px-3 py-2">
                        {category}
                    </p>
                {:else}
                    <p class="text-sm text-neutral-500">
                        No categories yet
                    </p>
                {/each}
            </div>
        </section>

        <!-- Logout -->
        <div class="mt-auto shrink-0 border-t border-neutral-700 pt-4">
            <button onclick={onLogout} type="submit" class="w-full text-left">
                Log out
            </button>
        </div>
    </div>
</aside>

