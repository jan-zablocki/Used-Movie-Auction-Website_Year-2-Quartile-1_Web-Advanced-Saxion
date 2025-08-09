<script>
    export let auction;
</script>

<div class="auction-container">
    <a href="/auctions/{auction.id}">
        <img class="auction-image" src="{auction.image}" alt="{auction.name} poster"/>
    </a>
    <div class="auction-info">
        <p>{auction.name}</p>
        <p>{auction.year} - {auction.category}</p>
    </div>
</div>

<!--CSS made with help of chatGPT-->
<style>
    .auction-container {
        position: relative;
        width: 300px;
        overflow: hidden;
    }

    .auction-image {
        display: block;
        width: 100%;
        height: auto;
        transition: transform 0.3s ease-in-out;
    }

    .auction-info {
        position: absolute;
        bottom: -100px;
        left: 0;
        right: 0;
        background: rgba(0, 0, 0, 0.7);
        color: white;
        padding: 10px;
        text-align: center;
        transition: bottom 0.3s ease-in-out;
        font-size: 14px;
    }

    .auction-container:hover .auction-info {
        bottom: 0;
    }

    .auction-container:hover .auction-image {
        transform: scale(1.1);
    }
</style>

