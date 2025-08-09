<script>
    import { token } from '../../stores/auth.js';
    import { writable } from 'svelte/store';
    import router from "page";

    let email = '';
    let username = '';
    let password = '';

    let error = writable(null);

    async function register() {
        error.set(null);

        try {
            const response = await fetch('http://localhost:3000/api/v1/authentication/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: email,
                    username: username,
                    password: password
                })
            });

            const data = await response.json();

            if (response.status === 201) {
                token.set(data.token);
                router('/')
            } else {
                error.set(data.error || 'An error occurred during registration.');
            }
        } catch (err) {
            error.set('Failed to connect to the server.');
        }
    }
</script>

<div class="register-container">
    <h1>Register</h1>

    <div>
        <input type="email" placeholder="Email" bind:value={email} required />
    </div>
    <div>
        <input type="text" placeholder="Username" bind:value={username} required />
    </div>
    <div>
        <input type="password" placeholder="Password" bind:value={password} required/>
    </div>

    {#if $error}
        <div class="error-message">{$error}</div>
    {/if}

    <button on:click={register}>Register</button>

    <a href='/authentication/login'>Go back to login page</a>
</div>

<!--CSS made with help of chatGPT-->
<style>
    .register-container {
        max-width: 400px;
        margin: 0 auto;
        padding: 2rem;
        background-color: #f9f9f9;
        border-radius: 8px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }
    h1 {
        text-align: center;
    }
    input {
        width: 100%;
        padding: 0.8rem;
        margin-bottom: 1rem;
        border: 1px solid #ccc;
        border-radius: 4px;
    }
    button {
        width: 100%;
        padding: 0.8rem;
        background-color: #007bff;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }
    .error-message {
        color: red;
        margin-bottom: 1rem;
        text-align: center;
    }
</style>