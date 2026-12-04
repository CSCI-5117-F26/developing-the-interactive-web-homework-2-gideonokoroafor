<script lang="ts">
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
    import { page } from '$app/state';
    import { Icon } from "svelte-icons-pack";
	import { LuTrash2 } from "svelte-icons-pack/lu";

    let { name, email, categories, createAction, deleteAction, onLogout }  = $props();

    let addCategory = $state(false)
    let category = $state("")

    function cancelCategory() {
        addCategory = false;
        category = "";
    }
</script>

<aside class="sidebar menu">

    <div class="mb-4">
        <p class="has-text-weight-semibold">{name}</p>
        <p class="is-size-7 has-text-grey">{email}</p>
    </div>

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
        <button onclick={()=> addCategory = !addCategory} class="button is-ghost" type="button">+</button>
    </div>

    {#if addCategory}
        <form 
            method="POST" 
            action={createAction}
            use:enhance={() => {
            return async ({ result, update }) => {
                await update();

                if (result.type === 'success') {
                    cancelCategory();
                }
            };
        }}>
            <input class="input is-small" bind:value={category} name="category" placeholder="eg. school" />
            <div class="buttons is-justify-content-flex-end mt-2">
                    <button
                        class="button is-ghost is-small"
                        type="button"
                        onclick={cancelCategory}
                    >
                        Cancel
                    </button>

                    <button
                        class="button is-ghost is-small"
                        type="submit"
                        disabled={!category.trim()}
                    >
                        Add
                    </button>
                </div>
        </form>
    {/if}

    <ul class="menu-list categories mt-0">
        {#each categories as category (category.id)}
            <li class="is-flex is-align-items-center">
                <a
                    href={`/todos/${category.id}`}
                    class="is-flex-grow-1"
                    class:is-active={page.url.pathname === `/todos/${category.id}` || page.url.pathname === `/done/${category.id}`}
                >
                    {category.name}
                </a>

                <form
                    method="POST"
                    action={deleteAction}
                    use:enhance={()=> {
                        const isCurrentCategory = page.params.category === category.id
                        const destination = page.url.pathname.startsWith('/done') ? '/done' : '/todos'

                        return async ({ result, update }) => {
                            if(result.type === 'success' && isCurrentCategory){
                                await goto(destination, {invalidateAll: true})
                            } else {
                                await update();
                            }
                        }
                    }

                    }
                >
                    <input
                        type="hidden"
                        name="id"
                        value={category.id}
                    />

                    <button
                        class="button is-ghost is-small"
                        type="submit"
                        aria-label="Delete category"
                    >
                        <span class="icon">
                            <Icon src={LuTrash2} size="14" />
                        </span>
                    </button>
                </form>
            </li>
        {:else}
            <li class="is-size-7 has-text-grey mt-5">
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