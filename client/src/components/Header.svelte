<script>
    import { token } from '../stores/auth.js';

    export let isAdmin = true;
    export let isLoggedIn = true;

    function logOut() {
        token.set(null);
        console.log("The user has been logged out");
    }
</script>

{#if isLoggedIn}
    <nav>
        <a href="/">Movie Auction Site</a>
        <ul>
            <li><a href="/my-bids">My Bids</a></li>
            {#if isAdmin}
                <li><a href="/admin-tools">Admin Tools</a></li>
            {/if}
            <li><a href="/" on:click={logOut}>Log out</a></li>
        </ul>
    </nav>
{/if}

<!--CSS made with help of chatGPT-->
<style>
    nav {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem;
        background-color: #e0e0e0;
        border-bottom: 1px solid #ccc;
    }

    ul {
        list-style-type: none;
        display: flex;
        gap: 1.5rem;
        padding: 0;
        margin: 0;
    }

    a {
        text-decoration: none;
        color: black;
    }
</style>