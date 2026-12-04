<script lang="ts">
	import TaskForm from "./TaskForm.svelte";

    let { 
        categories = [],
        defaultCategoryId = "",
        showCategory = true
    }: {
        categories: { id: string, name: string}[]
        defaultCategoryId?: string
        showCategory?: boolean
    } = $props();

    let addingTask = $state(false)

</script>


{#if addingTask}
    <TaskForm
        action="?/create"
        {categories}
        initialCategoryId={defaultCategoryId}
        {showCategory}
        submitLabel="Add Task"
        onCancel={()=> addingTask = false}
        onSuccess={()=> addingTask = false}
    />
{:else}
    <button
        class="task-composer has-text-left"
        type="button"
        onclick={() => addingTask = true}
    >
        + &nbsp; Add a task...
    </button>
{/if}