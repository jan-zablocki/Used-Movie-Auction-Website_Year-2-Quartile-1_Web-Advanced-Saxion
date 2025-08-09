<script>
    import {token} from "../../stores/auth.js";
    import router from "page";

    let name = '';
    let description = '';
    let category = '';
    let image = '';
    let startingPrice = '';
    let endDate = -1;
    let year = -1;

    let currentToken = null;

    token.subscribe(value => {
        currentToken = value;
    });

    async function submitAuction() {
        const auctionData = {
            name,
            description,
            category,
            image,
            startingPrice: parseFloat(startingPrice),
            endDate: calculateEndDate(endDate),
            year: year
        };

        try {
            const response = await fetch('http://localhost:3000/api/v1/auctions/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${currentToken}`
                },
                body: JSON.stringify(auctionData)
            });

            if (response.status === 201) {
                const responseData = await response.json();
                const id = responseData.id;
                // Redirect to the auction page with the ID
                router(`/auctions/${id}`);
            } else {
                alert('Failed to submit auction: ' + response.status);
            }
        } catch (error) {
            alert('Error submitting auction: ' + error);
        }
    }

    function calculateEndDate(days) {
        const today = new Date();
        today.setDate(today.getDate() + days - 1);
        return today.toISOString();
    }
</script>

<h1>Add Auction</h1>
<form on:submit|preventDefault={submitAuction}>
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
            <option value="" disabled>Select a category</option>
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
        <label for="startingPrice">Starting Price:</label>
        <input id="startingPrice" bind:value={startingPrice} type="number" step="0.01" required />
    </div>

    <div>
        <label for="endDate">End Date (in days):</label>
        <input id="endDate" bind:value={endDate} type="number" required />
    </div>

    <div>
        <label for="year">Year:</label>
        <input id="year" bind:value={year} type="number" required />
    </div>

    <button type="submit">Submit</button>
</form>