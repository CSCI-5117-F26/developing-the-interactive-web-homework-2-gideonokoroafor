<script lang="ts">
	import TaskItem from '#lib/components/TaskItem.svelte';

    let { data } = $props();
</script>

<div class="mb-5">
    <h1 class="title is-3 mb-2">My To-Dos</h1>

    <p class="is-size-6 has-text-grey">
        All your completed tasks
    </p>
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