<script>
    import Bid from "./Bid.svelte";

    export let bids;
</script>

<ul class="bids-list">
    {#each bids as bid}
        <Bid {bid}/>
    {/each}
</ul>

<!--CSS made with help of chatGPT-->
<style>
    .bids-list {
        list-style-type: none;
        padding: 0;
    }
</style>