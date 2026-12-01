<script lang="ts">
	import { page } from '$app/state';

    let { data } = $props()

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

<div class="task-list">
    {#each data.todos as todo (todo.id)}
        <div class="task-item is-flex is-align-items-center is-gap-3">
            <input
                type="checkbox"
                checked={todo.completed}
                aria-label="Completed task"
                disabled
            />

            <span class="completed-task">
                {todo.text}
            </span>
        </div>
    {:else}
        <p class="has-text-grey has-text-centered py-5">
            No completed tasks yet.
        </p>
    {/each}
</div>