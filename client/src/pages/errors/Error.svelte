<script>
    export let params;

    const code = params?.code;
    const status = params?.status;
</script>

<h1>Error {code}</h1>
<p>{status}</p>