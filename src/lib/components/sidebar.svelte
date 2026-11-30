<script lang="ts">
    import { page } from '$app/state';

    let { name, email, onLogout }: {
        name: string;
        email: string;
        onLogout: () => void | Promise<void>;
    } = $props();

    let categories = $state<string[]>([]);
</script>

<aside class="sidebar menu">

    <div class="mb-4">
        <p class="has-text-weight-semibold">{name}</p>
        <p class="is-size-7 has-text-grey">{email}</p>
    </div>

    <!-- <p class="menu-label">Navigation</p> -->

    <ul class="menu-list">
        <li class="mb-2">
            <a href="/todos"
                class:is-active={page.url.pathname === '/todos'}>
                All To-Dos
            </a>
        </li>
        
        <li>
            <a href="/done"
                class:is-active={page.url.pathname === '/done'}>
                Done
            </a>
        </li>
    </ul>

    <div class="is-flex is-justify-content-space-between is-align-items-center mt-5">
        <p class="menu-label mb-0">Categories</p>
        <button class="button is-ghost" type="button">+</button>
    </div>

    <ul class="menu-list categories mt-3">
        {#each categories as category}
            <li>{category}</li>
        {:else}
            <li class="is-size-7 has-text-grey">
                No categories yet
            </li>
        {/each}
    </ul>

    <div class="sidebar-footer">
        <button class="button is-ghost" onclick={onLogout}>
            Log out
        </button>
    </div>

</aside>