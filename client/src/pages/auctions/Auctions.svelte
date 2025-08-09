<script>
    import PosterTile from "../../components/auctions/PosterTile.svelte";
    import loadingImage from "../../assets/loading.gif";
    import SearchBar from "../../components/auctions/SearchBar.svelte";
    import router from "page";
    import {token} from "../../stores/auth.js";

    let auctions;
    let loading = true;
    let currentToken = null;

    token.subscribe(value => {
        currentToken = value;
    });

    retrieveData()

    async function retrieveData(){
        try {
            const response = await fetch("http://localhost:3000/api/v1/auctions", {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${currentToken}`,
                }
            });
            if (response.ok) {
                auctions = await response.json();
            } else {
                const code = response.status;
                router('/error/unknown/' + code);
            }
        } catch (ERR_CONNECTION_REFUSED) {
            router('/error/' + 503 + '/' + 'Unable to connect to backend');
        } finally {
            loading = false
        }
    }

    function handleSearchData(event) {
        auctions = event.detail.auctions; // Get the auction data from the child
        loading = false;
    }
</script>
<main>

    {#if loading}
        <div class="loading-gif">
            <img src={loadingImage} width="50" alt="Loading..."/>
        </div>
    {/if}

    {#if auctions}
        <SearchBar on:data={handleSearchData} />
        <div class="auction-list-container">
            <div class="auction-list">
                {#each auctions as auction}
                    <div class="auction-item">
                        <PosterTile {auction} />
                    </div>
                {/each}
            </div>
        </div>
    {/if}
</main>

<!--CSS made with help of chatGPT-->
<style>

    .loading-gif {
        padding: 30px;
    }

    .auction-list-container {
        display: flex;
        justify-content: center;
        padding: 20px;
    }

    .auction-list {
        display: flex;
        flex-wrap: wrap;
        gap: 15px;
        justify-content: center;
        max-width: 80%;
    }

    .auction-item {
        flex: 1 1 calc(30% - 15px);
        max-width: calc(35% + 15px);
    }
</style>