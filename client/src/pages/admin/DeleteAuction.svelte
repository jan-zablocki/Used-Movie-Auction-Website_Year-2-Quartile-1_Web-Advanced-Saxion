<script>
    import router from "page";
    import {token} from "../../stores/auth.js";
    import {writable} from "svelte/store";

    const error = writable(null);

    let auctionId = '';
    let currentToken = null;

    token.subscribe(value => {
        currentToken = value;
    });

    async function deleteAuction() {
        error.set(null);

        try {
            const response = await fetch(`http://localhost:3000/api/v1/auctions/${auctionId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${currentToken}`,
                },
            });

            const responseData = await response.json();

            if(!response.ok){
                error.set(responseData.error || 'An error occurred during registration.');
            } else {
                router('/');
            }

        } catch (err) {
            error.set('Failed to connect to the server.');
        }
    }
</script>

<form on:submit|preventDefault={deleteAuction}>
    <div>
        <label for="auctionId">Auction ID:</label>
        <input id="auctionId" bind:value={auctionId} type="text" placeholder="Enter auction ID" required />
    </div>
    <button type="submit">
        Delete Auction
    </button>
    {#if $error}
        <div class="error-message">{$error}</div>
    {/if}
</form>

<!--CSS made with help of chatGPT-->
<style>
    button {
        margin-top: 1rem;
        color: red;
    }

    .error-message {
        color: red;
        margin-bottom: 1rem;
        text-align: center;
    }
</style>