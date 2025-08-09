<script>
    import { onMount } from 'svelte';

    export let auctionData;

    let days, hours, minutes, seconds;
    let auctionEnded = false;

    //This part of code was written by chatGPT to make it simpler to display end date. I do understand it though.
    onMount(() => {
        const updateTimer = () => {
            const now = new Date();
            const endDate = new Date(auctionData.endDate);
            const diff = endDate - now;

            if (diff <= 0) {
                auctionEnded = true;
            } else {
                days = Math.floor(diff / (1000 * 60 * 60 * 24));
                hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                seconds = Math.floor((diff % (1000 * 60)) / 1000);
            }
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);
        return () => clearInterval(interval);
    });
</script>

<div class="auction-container">
    <h1 class="auction-title">{auctionData.name}</h1>

    <div class="auction-meta">
        <span class="auction-year">{auctionData.year}</span> -
        <span class="auction-category">{auctionData.category}</span>
    </div>

    <p class="auction-description">{auctionData.description}</p>

    {#if auctionEnded}
        <p>Auction has ended!</p>
    {:else}
        <p class="auction-end-date">
            <strong>Ending in:</strong> {days > 0 ? `${days} days ` : ''}{hours > 0 ? `${hours} hours ` : ''}{minutes > 0 ? `${minutes} minutes ` : ''}{seconds > 0 ? `${seconds} seconds` : ''}
        </p>
    {/if}
</div>

<!--CSS made with help of chatGPT-->
<style>
    .auction-container {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        padding: 1rem 1.5rem;
        max-width: 100%;
        box-sizing: border-box;
    }

    .auction-title {
        font-size: 2rem;
        font-weight: bold;
        margin-bottom: 0.5rem;
        width: 100%;
        text-align: left;
        margin-top: 0;
    }

    .auction-meta {
        font-size: 1.2rem;
        color: #666;
        margin-bottom: 1rem;
        width: 100%;
        text-align: left;
    }

    .auction-description {
        font-size: 1rem;
        color: #333;
        line-height: 1.5;
        text-align: left;
        width: 100%;
    }

    .auction-end-date {
        font-size: 1rem;
        color: #333;
        line-height: 1.5;
        text-align: left;
        width: 100%;
        margin-top: 1rem;
    }
</style>