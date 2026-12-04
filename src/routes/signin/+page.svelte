
<script lang="ts">
    import { authClient } from '#lib/auth-client.ts';
    import { goto } from '$app/navigation';

    let email = $state('');
    let password = $state('');
    let errorMsg = $state('');
    let loading = $state(false);

    async function handleSignin(e: SubmitEvent) {
        e.preventDefault();
        errorMsg = '';
        loading = true;

        try {
            const { error } = await authClient.signIn.email({
                email,
                password
            });

            if (error) {
                errorMsg = error.message ?? 'Sign in failed.';
                return;
            }

            goto('/todos');
        } catch {
            errorMsg = 'Something went wrong. Please try again.';
        } finally {
            loading = false;
        }
    }
</script>

<div class="auth-page">
    <form class="auth-form" onsubmit={handleSignin}>

        <div class="has-text-centered mb-5">
            <h1 class="title is-4 mb-2">
                Login to your account
            </h1>

            <p class="is-size-7 has-text-grey">
                Enter your email below to login to your account
            </p>
        </div>

        <div class="field">
            <label class="label" for="email">Email</label>

            <div class="control">
                <input
                    class="input"
                    id="email"
                    type="email"
                    bind:value={email}
                    placeholder="my@example.com"
                    autocomplete="email"
                    required
                />
            </div>
        </div>

        <div class="field">
            <label class="label" for="password">Password</label>

            <div class="control">
                <input
                    class="input"
                    id="password"
                    type="password"
                    bind:value={password}
                    autocomplete="current-password"
                    required
                />
            </div>
        </div>

        {#if errorMsg}
            <p class="help is-danger mb-3" role="alert">
                {errorMsg}
            </p>
        {/if}

        <button
            class="button is-primary is-fullwidth mt-4"
            type="submit"
            disabled={loading}
            class:is-loading={loading}
        >
            Login
        </button>

        <p class="has-text-centered is-size-7 mt-5">
            Don't have an account?
            <a href="/signup">Sign up</a>
        </p>

    </form>
</div>

