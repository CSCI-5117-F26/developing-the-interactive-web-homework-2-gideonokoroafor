<script lang="ts">
	import { enhance } from "$app/forms";
    
    let { 
        categories = [],
        action,
        initialText = "",
        initialCategoryId = "",
        showCategory = true,
        submitLabel = "Add Task",
        onCancel,
        onSuccess
    }: {
        categories?: { id: string, name: string }[]
        action: string, 
        initialText?: string,
        initialCategoryId?: string,
        showCategory?: boolean,
        submitLabel: string,
        onCancel?: () => void,
        onSuccess?: () => void
    } = $props();

    const id = $props.id()

    let text = $derived(initialText)
    let categoryId = $derived(initialCategoryId)

    function resetForm() {
        text = initialText;
        categoryId = initialCategoryId;
    }

    function cancelTask() {
        resetForm();
        onCancel?.();
    }

</script>

<form
    class="task-composer"
    method="POST"
    {action}
    use:enhance={() => {
        return async ({ result, update }) => {
            await update({ reset: false });
            if (result.type === "success") { resetForm(); onSuccess?.()};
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

    <div class="is-flex is-align-items-flex-end is-justify-content-space-between is-flex-wrap-wrap is-gap-3">
        {#if showCategory}
            <div>
                <label class="label is-small" for="category-{id}">Category</label>
                <div class="select is-rounded">
                    <select id="category-{id}" name="categoryId" bind:value={categoryId}>
                        <option value="">No category</option>
                        {#each categories as category (category.id)}
                            <option value={category.id}>{category.name}</option>
                        {/each}
                    </select>
                </div>
            </div>
        {:else}
            <input type="hidden" name="categoryId" value={categoryId} />
        {/if}

        <div class="buttons">
            {#if onCancel}
                <button class="button is-ghost" type="button" onclick={cancelTask}>Cancel</button>
            {/if}
            <button class="button is-primary is-rounded" type="submit" disabled={!text.trim()}>
                {submitLabel}
            </button>
        </div>
    </div>
</form>

