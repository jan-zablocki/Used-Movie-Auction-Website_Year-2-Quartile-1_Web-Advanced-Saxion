<script>
    import {token} from "../../stores/auth.js";
    import {writable} from "svelte/store";

    export let bidData = [];
    export let auctionData;

    let auctionActive = true;
    let bidAmount = '';
    let currentToken = null;

    const error = writable(null);

    token.subscribe(value => {
        currentToken = value;
    });

    checkBiddingAbility();

    function checkBiddingAbility() {
        const now = new Date();
        const endDate = new Date(auctionData.endDate);
        const diff = endDate - now;

        if (diff <= 0) {
            auctionActive = false;
        }
    }

    //Code based on chatGPT response
    function sortByLatest(bids) {
        return bids.slice().sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    //Code based on chatGPT response
    function formatTimeAgo(date) {
        const seconds = Math.floor((new Date() - date) / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);

        if (seconds < 60) return `${seconds} seconds ago`;
        if (minutes < 60) return `${minutes} minutes ago`;
        return `${hours} hours ago`;
    }

    const submitBid = async () => {
        error.set(null);

        if (!bidAmount) {
            error.set('Please enter a bid amount');
            return;
        }

        const bidData = {
            amount: parseFloat(bidAmount),
        };

        try {
            const response = await fetch(`http://localhost:3000/api/v1/bids/auction/${auctionData.id}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${currentToken}`,
                },
                body: JSON.stringify(bidData),
            });

            if (!response.ok) {
                const data = await response.json();
                error.set(data.error || 'An error has occurred.');
            } else {
                bidAmount = '';
                location.reload();
            }

        } catch (err) {
            error.set('Failed to connect to the server.');
        }
    };

    //Code based on chatGPT response
    $: precalculatedBids = sortByLatest(bidData).map(bid => ({
        ...bid,
        timeAgo: formatTimeAgo(new Date(bid.date))
    }));
</script>

<div class="bid-container">
    <h2 class="latest-bid"> € {precalculatedBids[0]?.amount.toFixed(2) || '0.00'}</h2>
    {#if auctionActive}
        <div class="bid-form">
            <input
                    type="text"
                    placeholder="Enter your bid"
                    class="bid-input"
                    bind:value={bidAmount}
            />
            <button class="bid-button" on:click={submitBid}>Bid!</button>
        </div>
        {#if $error}
            <div class="error-message">{$error}</div>
        {/if}
    {/if}
    <div class="bid-list">
        {#if bidData.length > 0}
            {#each precalculatedBids as bid}
                <p class="bid-item">
                    {bid.user}: € {bid.amount.toFixed(2)} - {bid.timeAgo}
                </p>
            {/each}
        {/if}
    </div>
</div>

<!--CSS made with help of chatGPT-->
<style>
    .bid-container {
        background-color: #f4f4f4;
        padding: 1rem 1.5rem;
        border: 1px solid #ddd;
        border-radius: 8px;
        width: 300px;
        text-align: left;
    }

    .latest-bid {
        font-size: 2rem;
        font-weight: bold;
        margin-bottom: 1rem;
        margin-top: 0.5rem;
    }

    .bid-form {
        display: flex;
        gap: 0.5rem;
        margin-bottom: 1rem;
    }

    .bid-input {
        padding: 0.5rem;
        font-size: 1rem;
        border: 1px solid #ccc;
        border-radius: 4px;
        flex-grow: 1;
    }

    .bid-button {
        padding: 0.5rem 1rem;
        font-size: 1rem;
        color: white;
        background-color: #101010;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }

    .bid-list {
        font-size: 0.9rem;
        color: #333;
        list-style-type: none;
        padding: 0;
    }

    .bid-item {
        margin-bottom: 0.5rem;
    }

    .error-message {
        color: red;
        margin-bottom: 1rem;
        text-align: center;
    }
</style>