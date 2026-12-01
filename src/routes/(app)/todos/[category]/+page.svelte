<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
    import { Icon } from "svelte-icons-pack";
	import { LuTrash2 } from "svelte-icons-pack/lu";

    let { data } = $props()

    let addingTask = $state(false)
    let text = $state("")

    function cancelTask() {
        addingTask = false;
        text = ""
    }

</script>

<div class="mb-5">
    <h1 class="title is-3 mb-4">{data.category.name}</h1>

    <div class="buttons has-addons">
        <a
            href={`/todos/${data.category.id}`}
            class="button is-small"
            class:is-primary={page.url.pathname === `/todos/${data.category.id}`}
            class:is-ghost={page.url.pathname !== `/todos/${data.category.id}`}
        >
            Active Tasks
        </a>

        <a
            href={`/done/${data.category.id}`}
            class="button is-small"
            class:is-primary={page.url.pathname === `/done/${data.category.id}`}
            class:is-ghost={page.url.pathname !== `/done/${data.category.id}`}
        >
            Completed Tasks
        </a>
    </div>
</div>

{#if addingTask}
    <form
        class="task-composer"
        method="POST"
        action="?/create"
        use:enhance={() => {
            return async ({ result, update }) => {
                await update();

                if (result.type === 'success') {
                    cancelTask();
                }
            };
        }}
    >
        <div class="field">
            <textarea
                class="textarea"
                name="text"
                placeholder="What do you need to do?"
                rows="3"
                bind:value={text}
                required
            ></textarea>
        </div>

        <div class="is-flex is-align-items-flex-end
                    is-justify-content-space-between is-flex-wrap-wrap
                    is-gap-3">

            <div>
                <label class="label is-small" for="category">
                    Category
                </label>

                <div class="select is-rounded">
                    <select
                        id="category"
                        name="categoryId"
                        bind:value={data.category.id}
                    >
                        <option value={data.category.id}>{data.category.name}</option>
                        
                    </select>
                </div>
            </div>

            <div class="buttons">
                <button
                    class="button is-ghost"
                    type="button"
                    onclick={cancelTask}
                >
                    Cancel
                </button>

                <button
                    class="button is-primary is-rounded"
                    type="submit"
                    disabled={!text.trim()}
                >
                    Add Task
                </button>
            </div>

        </div>
    </form>
{:else}
    <button
        class="task-composer has-text-left"
        type="button"
        onclick={() => addingTask = true}
    >
        + &nbsp; Add a task...
    </button>
{/if}


<div class="task-list mt-5">
    {#each data.todos as todo (todo.id)}
        <form
            method="POST"
            action="?/isCompleted"
            class="task-item is-flex is-align-items-center is-gap-3"
            use:enhance
        >
            <input type="hidden" name="id" value={todo.id} />

            <input
                type="checkbox"
                name="completed"
                aria-label="Complete task"
                checked={todo.completed}
                onchange={(e) => {
                    if (e.currentTarget.checked) {
                        e.currentTarget.form?.requestSubmit();
                    }
                }}
            />

            <a href={`/todo/${todo.id}`} class="is-flex-grow-1">
                {todo.text}
            </a>

            
            <button class="button is-ghost is-small" type="submit" formaction="?/delete" aria-label="Delete task">
                <span class="icon">
                    <Icon src={LuTrash2} size="18" />
                </span>
            </button>

        </form>
    {:else}
        <p class="has-text-grey has-text-centered py-5">
            No tasks yet.
        </p>
    {/each}
</div>