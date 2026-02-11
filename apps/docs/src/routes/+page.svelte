<script lang="ts">
    export let data;
</script>

<h2>DOCS</h2>

<ul>
    {#each data.users as user}
    <li>{user.email} ({user.role})</li>
    {/each}
</ul>