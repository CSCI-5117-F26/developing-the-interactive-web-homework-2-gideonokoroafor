<script lang="ts">
	import TaskComposer from "#lib/components/TaskComposer.svelte";
	import TaskItem from "#lib/components/TaskItem.svelte";

    let { data } = $props()


</script>


<div class="mb-5">
    <h1 class="title is-3 mb-2">{data.user.name.trim().split(/\s+/)[0]}'<samp>s</samp> Todo App</h1>
</div>

<TaskComposer categories={data.categories}/>

<div class="mt-5">
    <p class="is-size-6 has-text-grey">
        All your active tasks
    </p>
</div>

<div class="task-list mt-5">
    {#each data.todos as todo (todo.id)}
        <TaskItem taskId={todo.id} isCompleted={todo.completed} text={todo.text}/>
    {:else}
        <p class="has-text-grey has-text-centered py-5">
            No tasks yet.
        </p>
    {/each}
</div>
