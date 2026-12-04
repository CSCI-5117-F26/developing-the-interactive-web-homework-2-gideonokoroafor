<script lang="ts">
    import { enhance } from "$app/forms";
    import { Icon } from "svelte-icons-pack";
	import { LuTrash2 } from "svelte-icons-pack/lu";

    let { taskId, isCompleted, text}: {
        taskId: string
        isCompleted: boolean
        text: string
    } = $props()

</script>


<form
    method="POST"
    action="?/isCompleted"
    class="task-item is-flex is-align-items-center is-gap-3"
    use:enhance
>
    <input type="hidden" name="id" value={taskId} />

    <input
        type="checkbox"
        name="completed"
        aria-label="Complete task"
        checked={isCompleted}
        disabled={isCompleted}
        onchange={(e) => {
            if (e.currentTarget.checked) {
                e.currentTarget.form?.requestSubmit();
            }
        }}
    />

    {#if isCompleted}
        <span class="completed-task is-flex-grow-1 truncate-text">
            {text}
        </span>
    {:else}
        <a href={`/todo/${taskId}`} class="is-flex-grow-1 truncate-text">
            {text}
        </a>
    {/if}

    <button class="button is-ghost is-small" type="submit" formaction="?/delete" aria-label="Delete task">
        <span class="icon">
            <Icon src={LuTrash2} size="18" />
        </span>
    </button>

</form>