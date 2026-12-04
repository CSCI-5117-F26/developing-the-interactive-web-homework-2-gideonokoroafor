<script lang="ts">
	import TaskItem from '#lib/components/TaskItem.svelte';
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
        <TaskItem taskId={todo.id} isCompleted={todo.completed} text={todo.text}/>
    {:else}
        <p class="has-text-grey has-text-centered py-5">
            No completed tasks yet.
        </p>
    {/each}
</div>