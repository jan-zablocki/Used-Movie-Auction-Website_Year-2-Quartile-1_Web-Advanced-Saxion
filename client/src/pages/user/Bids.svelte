<script>
    import { onMount } from 'svelte';
    import {token} from "../../stores/auth.js";
    import loadingImage from "../../assets/loading.gif";
    import Bids from "../../components/bids/Bids.svelte";
    import router from "page";

    let bids = [];
    let loading = true;

    let currentToken = null;

    token.subscribe(value => {
        currentToken = value;
    });

    async function fetchBids() {
        try {
            const response = await fetch("http://localhost:3000/api/v1/bids/user", {
                headers: {
                    'Authorization': `Bearer ${currentToken}`
                }
            });

            if (response.ok) {
                bids = await response.json();
            } else {
                const json = await response.json();
                const code = response.status;
                router('/error/' + code + '/' + json.error);

            }
        } catch(ERR_CONNECTION_REFUSED){
            router('/error/' + 503 + '/' + 'Unable to connect to backend');
        } finally {
            loading = false;
        }
    }

    onMount(() => {
        fetchBids();
    });
</script>

<main>
    <h1>Your Bids</h1>
    {#if loading}
        <div class="loading-gif">
            <img src={loadingImage} width="50" alt="Loading..."/>
        </div>
    {:else if bids.length === 0}
        <p>No bids were made.</p>
    {:else}
      <Bids {bids}/>
    {/if}
</main>

<!--CSS made with help of chatGPT-->
<style>
    main {
        max-width: 600px;
        margin: 0 auto;
        padding: 20px;
        font-family: Arial, sans-serif;
        background-color: #f2f2f2;
        border-radius: 8px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    h1 {
        text-align: center;
        color: #333;
        margin-bottom: 20px;
    }

    .loading-gif {
        padding: 30px;
    }

    p {
        text-align: center;
        color: #555;
    }

    @media (max-width: 600px) {
        main {
            padding: 10px;
        }

        h1 {
            font-size: 1.5em;
        }

    }
</style>