<script>
  import Header from "./components/Header.svelte";
  import Auctions from "./pages/auctions/Auctions.svelte";
  import Auction from "./pages/auctions/Auction.svelte";
  import UnknownError from "./pages/errors/Error.svelte";
  import Bids from "./pages/user/Bids.svelte";
  import AdminTools from "./pages/admin/AdminTools.svelte";
  import NewAuction from "./pages/admin/NewAuction.svelte";
  import EditAuction from "./pages/admin/EditAuction.svelte";
  import UserManagement from "./pages/admin/RoleManagement.svelte";
  import Login from "./pages/user/Login.svelte";

  import router from 'page';
  import { token } from './stores/auth.js';
  import {isTokenValid, isTokenInvalid, isUserAdmin, isTokenAdmin} from "./middelware/auth.js";
  import Register from "./pages/user/Register.svelte";
  import DeleteAuction from "./pages/admin/DeleteAuction.svelte";

  let page;
  let params;
  let isLoggedIn = false;
  let isAdmin = false;
  let currentToken = null;

  token.subscribe(value => {
    currentToken = value;
  });

  router('/',isTokenValid, (ctx) =>{
    page = Auctions;
    params = ctx;
    isLoggedIn = true;
    isAdmin = isTokenAdmin(currentToken);
  })

  router('/my-bids',isTokenValid, (ctx) =>{
    page = Bids;
    params = ctx;
    isLoggedIn = true;
    isAdmin = isTokenAdmin(currentToken);
  })

  router('/auctions/:id',isTokenValid, (ctx) => {
    page = Auction;
    params = ctx.params;
    isLoggedIn = true;
    isAdmin = isTokenAdmin(currentToken);
  });

  router('/error/:code/:status',isTokenValid, (ctx) =>{
    page = UnknownError;
    params = ctx.params;
    isLoggedIn = true;
    isAdmin = isTokenAdmin(currentToken);
  })

  router('/admin-tools',isTokenValid, isUserAdmin, (ctx) =>{
    page = AdminTools;
    params = ctx;
    isLoggedIn = true;
    isAdmin = true
  })

  router('/admin-tools/new-auction',isTokenValid, isUserAdmin, (ctx) =>{
    page = NewAuction;
    params = ctx;
    isLoggedIn = true;
    isAdmin = true;
  })

  router('/admin-tools/edit-auction',isTokenValid, isUserAdmin, (ctx) =>{
    page = EditAuction;
    params = ctx;
    isLoggedIn = true;
    isAdmin = true;
  })

  router('/admin-tools/user-management', isTokenValid, isUserAdmin, (ctx) =>{
    page = UserManagement;
    params = ctx;
    isLoggedIn = true;
    isAdmin = true;
  })

  router('/authentication/login', isTokenInvalid, (ctx) => {
    page = Login;
    params = ctx;
    isLoggedIn = false;
    isAdmin = false
  })

  router('/authentication/register', isTokenInvalid, (ctx) =>{
    page = Register;
    params = ctx;
    isLoggedIn = false;
    isAdmin = false;
  })

  router('/admin-tools/delete-auction', isTokenValid, isUserAdmin, (ctx) => {
    page = DeleteAuction;
    params = ctx;
    isLoggedIn = true;
    isAdmin = true;
  } )

  router('*', isTokenValid, () => {
    isLoggedIn = true;
    router('/error/404/Page not found');
    isAdmin = isTokenAdmin(currentToken);
  });

  router.start();
</script>

<main>
  <Header {isAdmin} {isLoggedIn}/>
  <svelte:component this={page} {params} />
</main>

<style>
  :root {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen,
      Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  }

  main {
    text-align: center;
    padding: 0;
    margin: 0 auto;
  }
</style>