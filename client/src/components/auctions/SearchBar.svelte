<script>
    import { createEventDispatcher } from 'svelte';
    import router from "page";
    import {token} from "../../stores/auth.js";

    let name = '';
    let category = '';
    let sort = '';
    let order = 'asc';
    let auctions = [];

    let currentToken = null;

    token.subscribe(value => {
        currentToken = value;
    });

    const dispatch = createEventDispatcher();

    async function fetchAuctionData() {

        const queryParams = new URLSearchParams();
        if (name) queryParams.append('name', name);
        if (category) queryParams.append('category', category);
        if (sort) queryParams.append('sort', sort);
        if (order) queryParams.append('order', order);

        const queryString = queryParams.toString();
        const url = queryString ? `http://localhost:3000/api/v1/auctions?${queryString}` : `http://localhost:3000/api/v1/auctions`;

        try {
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${currentToken}`,
                }
            });

            if (response.ok) {
                auctions = await response.json();
                dispatch('data', { auctions });
            } else {
                const code = response.status;
                router('/error/unknown/' + code);
            }
        } catch (ERR_CONNECTION_REFUSED) {
            router('/error/' + 503 + '/' + 'Unable to connect to backend');
        }
    }

    function handleKeyPress(event) {
        if (event.key === 'Enter') {
            fetchAuctionData();
        }
    }

</script>

<div class="search-filter-bar">
    <input type="text" placeholder="Search auctions by name..." bind:value={name} on:keypress={handleKeyPress}/>

    <select bind:value={category}>
        <option value="">All Categories</option>
        <option value="blu-ray">Blu-Ray</option>
        <option value="DVD">DVD</option>
        <option value="VHS">VHS</option>
    </select>

    <select bind:value={sort}>
        <option value="">Sort By</option>
        <option value="name">Name</option>
        <option value="year">Year</option>
    </select>

    <select bind:value={order}>
        <option value="asc">Ascending</option>
        <option value="desc">Descending</option>
    </select>

    <button on:click={fetchAuctionData}>Search</button>
</div>

<!--CSS made with help of chatGPT-->
<style>
    .search-filter-bar {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        border: 1px solid #ccc;
        border-radius: 5px;
    }

    input[type="text"] {
        flex: 1;
        padding: 0.5rem;
        border: none;
        border-radius: 5px;
    }

    select {
        padding: 0.5rem;
        border: none;
        border-radius: 5px;
        cursor: pointer;
    }

    button {
        padding: 0.5rem 1rem;
        background-color: #007bff;
        color: #fff;
        border: none;
        border-radius: 5px;
        cursor: pointer;
    }
</style>