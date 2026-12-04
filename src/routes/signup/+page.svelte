
<script lang="ts">
    import { authClient } from '#lib/auth-client.ts';
    import { goto } from '$app/navigation';

    let name = $state('');
    let email = $state('');
    let password = $state('');
    let confirmPassword = $state('');
    let errorMsg = $state('');
    let validationError = $state('');
    let loading = $state(false);

    async function handleSignup(e: SubmitEvent) {
        e.preventDefault();

        if (loading) return;

        validationError = '';
        errorMsg = '';

        if (password !== confirmPassword) {
            validationError = 'Passwords do not match.';
            return;
        }

        loading = true;

        try {
            const { error } = await authClient.signUp.email({
                name,
                email,
                password
            });

            if (error) {
                errorMsg = error.message ?? 'Signup failed.';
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
    <form class="auth-form" onsubmit={handleSignup}>

        <div class="has-text-centered mb-5">
            <h1 class="title is-4 mb-2">
                Create your account
            </h1>

            <p class="is-size-7 has-text-grey">
                Fill in the form below to create your account
            </p>
        </div>

        <div class="field">
            <label class="label" for="name">Name</label>

            <div class="control">
                <input
                    class="input"
                    id="name"
                    type="text"
                    bind:value={name}
                    placeholder="John Doe"
                    autocomplete="name"
                    required
                />
            </div>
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
                    autocomplete="new-password"
                    required
                />
            </div>
        </div>

        <div class="field">
            <label class="label" for="confirmPassword">
                Confirm Password
            </label>

            <div class="control">
                <input
                    class="input"
                    class:is-danger={!!validationError}
                    id="confirmPassword"
                    type="password"
                    bind:value={confirmPassword}
                    autocomplete="new-password"
                    required
                />
            </div>

            {#if validationError}
                <p class="help is-danger" role="alert">
                    {validationError}
                </p>
            {/if}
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
            Sign up
        </button>

        <p class="has-text-centered is-size-7 mt-5">
            Already have an account?
            <a href="/signin">Sign in</a>
        </p>

    </form>
</div>
