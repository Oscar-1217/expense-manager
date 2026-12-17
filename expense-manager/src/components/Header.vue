<script setup>
</script>

<template>
    <header>
        <RouterLink to="/">Overview</RouterLink>
        <RouterLink to="/new">New</RouterLink>
    </header>
</template>

<style scoped>
    header {
        display: flex;
        gap: 8px;
    }
    a {
        padding: 8px 16px;
        border: 1px solid #ccc;
        border-radius: 6px;
        text-decoration: none;
        color: inherit;
    }
    a.router-link-exact-active {
        background: #333;
        color: white;
    }
</style>