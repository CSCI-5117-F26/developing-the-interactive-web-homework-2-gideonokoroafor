<script lang="ts">
	import TaskForm from '#lib/components/TaskForm.svelte';

    const { data } = $props()

</script>

<div class="mb-5">
    <h1 class="title is-3 mb-2">My To-Dos</h1>
    <p class="is-size-6 has-text-grey">
        Edit your task
    </p>
</div>

<TaskForm
    action="?/updateTask"
    categories={data.categories}
    initialText={data.task.text}
    initialCategoryId={data.task.categoryId ?? ""}
    submitLabel="Save Changes"
/>