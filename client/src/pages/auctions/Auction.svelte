<script>
    import router from "page";
    import loadingImage from "../../assets/loading.gif";
    import BidManager from "../../components/auctions/BidManager.svelte";
    import AuctionData from "../../components/auctions/AuctionData.svelte";
    import {token} from "../../stores/auth.js";

    export let params;

    let loading = true;
    let response;
    let auctionData;
    let bidData;
    let currentToken = null;

    const auctionID = params?.id;

    token.subscribe(value => {
        currentToken = value;
    });

    fetchAuctionData(auctionID);
    fetchBidData(auctionID);

    async function fetchAuctionData(id) {
        try{
            response = await fetch(`http://localhost:3000/api/v1/auctions/${id}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${currentToken}`,
                }
            });
        } catch(ERR_CONNECTION_REFUSED){
            router('/error/' + 503 + '/' + 'Unable to connect to backend');
        }

        auctionData = await response.json();

        if (response.ok) {
            loading = false;
        } else {
            const code = response.status;
            router('/error/' + code + '/' + auctionData.error);
        }
    }

    async function fetchBidData(id) {
        try{
            response = await fetch(`http://localhost:3000/api/v1/bids/auction/${id}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${currentToken}`,
                }
            });
        } catch(ERR_CONNECTION_REFUSED){
            router('/error/' + 503 + '/' + 'Unable to connect to backend');
        }

        bidData = await response.json();

        if (response.ok) {
            loading = false;
            console.log(bidData)
        } else {
            const code = response.status;
            router('/error/' + code + '/' + bidData.error);
        }
    }
</script>

<main>
    {#if loading}
        <div class="loading-gif">
            <img src={loadingImage} width="50" alt="Loading..."/>
        </div>
    {/if}

    {#if auctionData}
        <div class="container">
            <div class="image">
                <img src="{auctionData.image}" alt="{auctionData.name} poster" width="500">
            </div>
            <div class="auction">
                <AuctionData {auctionData}></AuctionData>
            </div>
            <div class="bid">
                <BidManager {bidData} {auctionData}></BidManager>
            </div>
        </div>
    {/if}
</main>

<!--CSS made with help of chatGPT-->
<style>
    .loading-gif {
        padding: 30px;
    }

    .container {
        display: flex;
        flex-wrap: nowrap;
        justify-content: flex-start;
        width: auto;
        overflow: hidden;
        padding: 20px;
    }

    .image {
        flex: 0 0 auto;
        min-width: 500px;
    }

    .auction {
        flex: 1;
        min-width: 300px;
        padding: 0;
        margin: 0;
    }

    .bid {
        flex: 0 0 auto;
        min-width: 300px;
    }

    @media (max-width: 800px) {
        .container {
            flex-direction: column;
        }

        .bid {
            flex: 1;
            min-width: auto;
        }
    }
</style>