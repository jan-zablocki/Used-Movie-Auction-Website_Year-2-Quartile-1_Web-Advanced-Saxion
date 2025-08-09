<script>
    export let bid;
</script>

<li>
    <a class="bid-item" href={`/auctions/${bid.auctionID}`}>
        {bid.auctionName} <br>
        <strong>Amount:</strong> € {bid.amount.toFixed(2)} <br>
        <strong>Date:</strong> {new Date(bid.date).toLocaleString()}
    </a>
</li>

<!--CSS made with help of chatGPT-->
<style>
    .bid-item {
        display: block;
        background-color: #ffffff;
        border: 1px solid #ddd;
        border-radius: 5px;
        margin: 10px 0;
        padding: 15px;
        text-decoration: none;
        color: inherit;
        transition: box-shadow 0.3s, background-color 0.3s;
    }

    .bid-item:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        background-color: #f9f9f9;
    }

    @media (max-width: 600px) {
        .bid-item {
            padding: 10px;
        }
    }
</style>