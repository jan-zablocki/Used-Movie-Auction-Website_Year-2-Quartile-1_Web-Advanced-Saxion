<script>
    import {token} from "../../stores/auth.js";
    import {writable} from "svelte/store";

    const error = writable(null);
    const notification = writable(null);

    let username = "";
    let role = "bidder";
    let currentToken = null;

    token.subscribe(value => {
        currentToken = value;
    });

    const updateRole = async () => {
        error.set(null);
        notification.set(null);

        if (!username) {
            error.set("Please enter a username.");
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/api/v1/roles/' + username, {
                method: "PUT",
                headers: {
                    'Authorization': `Bearer ${currentToken}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ role }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                error.set(errorData.error || 'An error occurred while updating role.');
            } else {
                notification.set("Role updated successfully!");
            }
        } catch (err) {
            error.set('Failed to connect to the server.');
        }
    };
</script>

<form on:submit|preventDefault={updateRole}>
    <div>
        <label for="username">Username:</label>
        <input type="text" id="username" bind:value={username} placeholder="Enter username" required />
    </div>

    <div>
        Role:
        <label>
            <input type="radio" name="role" value="admin" bind:group={role} /> Admin
        </label>
        <label>
            <input type="radio" name="role" value="bidder" bind:group={role} /> Bidder
        </label>
    </div>

    <button type="submit">Update Role</button>
</form>

{#if $error}
    <div class="error-message">{$error}</div>
{/if}
{#if $notification}
    <p>{$notification}</p>
{/if}

<!--CSS made with help of chatGPT-->
<style>
    form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        width: 300px;
        margin: 0 auto;
    }
    label {
        margin-right: 1rem;
    }
    input[type="text"] {
        width: 100%;
        padding: 0.5rem;
        font-size: 1rem;
    }
    button {
        padding: 0.75rem;
        font-size: 1rem;
        background-color: #007bff;
        color: white;
        border: none;
        cursor: pointer;
    }
    button:hover {
        background-color: #0056b3;
    }

    .error-message {
        color: red;
        margin-bottom: 1rem;
        text-align: center;
    }
</style>