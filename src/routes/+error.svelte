<script>
  import { page } from '$app/state';
</script>

<div class="has-text-centered mt-6">
    {#if page.status === 404}
        <h1 class="title is-3 mb-4">404 - Page Not Found</h1>
        <p class="has-text-grey mb-4">Sorry, we couldn't find the page you're looking for.</p>
        <a href="/" class="button is-primary is-rounded">Go back home</a>
    {:else}
        <h1 class="title is-3">{page.status}: {page.error?.message}</h1>
    {/if}
</div>