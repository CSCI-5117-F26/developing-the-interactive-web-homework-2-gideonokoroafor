<script lang="ts">
	import { enhance } from '$app/forms';


    const { data } = $props()
    let text = $derived(data.task.text);
    let categoryId = $derived(data.task.categoryId ?? "")

</script>

<div class="mb-5">
    <h1 class="title is-3 mb-2">My To-Dos</h1>
    <p class="is-size-6 has-text-grey">
        Edit your task
    </p>
</div>

<!-- <form method="POST" action="?/updateTask">
  <textarea name="text" bind:value={text} placeholder="Update your task" required></textarea>
  <button type="submit">Update</button>
</form> -->

<form
    class="task-composer"
    method="POST"
    action="?/updateTask"
    use:enhance={() => {
        return async ({ update }) => {
            await update({reset: false});

        };
    }}
>
    <div class="field">
        <textarea
            class="textarea"
            name="text"
            placeholder="Update your task"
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
                    bind:value={categoryId}
                >
                    <option value="">Select Category</option>
                    {#each data.categories as category(category.id)}
                            <option value={category.id}>{category.name}</option>
                    {/each}
                </select>
            </div>
        </div>

        <div class="buttons">

            <button
                class="button is-primary is-rounded"
                type="submit"
                disabled={!text.trim()}
            >
                Update Task
            </button>
        </div>

    </div>
</form>