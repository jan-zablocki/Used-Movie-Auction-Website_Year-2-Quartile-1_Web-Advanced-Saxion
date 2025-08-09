<script>
    import { onMount } from 'svelte';
    import router from "page";
    import {token} from "../../stores/auth.js";
    import {writable} from "svelte/store";

    let auction;
    let auctionId = '';
    let name = '';
    let description = '';
    let category = '';
    let image = '';
    let startingPrice = '';
    let endDate = null;
    let year = null;

    let error = writable(null);
    let currentToken = null;

    token.subscribe(value => {
        currentToken = value;
    });

    async function loadAuction() {
        error.set(null);

        if (auctionId) {
            await fetchAuctionDetails(auctionId);
        } else {
            error.set('Correct Auction ID is required');
        }
    }

    async function fetchAuctionDetails(id) {
        error.set(null);

        try {
            const response = await fetch(`http://localhost:3000/api/v1/auctions/${id}`,{
                headers: {
                    'Authorization': `Bearer ${currentToken}`
                }
            });

            if (response.ok) {
                auction = await response.json();
                name = auction.name;
                description = auction.description;
                category = auction.category;
                image = auction.image;
                startingPrice = auction.startingPrice;
                endDate = calculateRemainingDays(auction.endDate);
                year = auction.year;
            } else {
                error.set('Auction not found');
                router('/admin-tools/edit-auction')
            }
        } catch (err) {
            error.set('Failed to connect to the server.');
        }
    }

    async function updateAuction() {
        error.set(null);

        const updatedData = {
            name,
            description,
            category,
            image,
            startingPrice: parseFloat(startingPrice),
            endDate: calculateEndDate(endDate),
            year: year
        };

        try {
            const response = await fetch(`http://localhost:3000/api/v1/auctions/${auctionId}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${currentToken}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updatedData)
            });

            const responseData = await response.json();

            if (!response.ok) {
                error.set('Failed to update auction:' + responseData.error);
            } else {
                router(`/auctions/${auctionId}`);
            }
        } catch (err) {
            error.set('Failed to connect to the server.');
        }
    }

    //Code based on chatGPT response
    function calculateRemainingDays(endDate) {
        const diffTime = Math.abs(new Date(endDate) - new Date());
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }

    //Code based on chatGPT response
    function calculateEndDate(days) {
        let today = new Date();
        today.setDate(today.getDate() + days);
        return today.toISOString();
    }

    onMount(() => {
        auctionId = prompt("Enter auction ID to edit");
        loadAuction();
    });
</script>

<h1>Edit Auction</h1>
{#if auction}
    <form on:submit|preventDefault={updateAuction}>
        <div>
            <label for="name">Name:</label>
            <input id="name" bind:value={name} type="text" required />
        </div>

        <div>
            <label for="description">Description:</label>
            <input id="description" bind:value={description} type="text" required />
        </div>

        <div>
            <label for="category">Category:</label>
            <select id="category" bind:value={category} required>
                <option value="blu-ray">Blu-ray</option>
                <option value="dvd">DVD</option>
                <option value="vhs">VHS</option>
            </select>
        </div>

        <div>
            <label for="image">Image URL:</label>
            <input id="image" bind:value={image} type="url" required />
        </div>

        <div>
            <label for="endDate">End Date (in days):</label>
            <input id="endDate" bind:value={endDate} type="number" required />
        </div>

        <div>
            <label for="year">Year:</label>
            <input id="year" bind:value={year} type="number" required />
        </div>

        <button type="submit">Update Auction</button>
    </form>
{:else}
    <a href="/admin-tools/edit-auction">Reload website</a>
{/if}

{#if $error}
    <div class="error-message">{$error}</div>
{/if}

<!--CSS made with help of chatGPT-->
<style>
    .error-message {
        color: red;
        margin-bottom: 1rem;
        text-align: center;
    }
</style>