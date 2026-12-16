<script setup>
    import {ref} from 'vue'
    const name = ref('User')
</script>

<template>
    <header>
        <h1> Hi {{name}}!</h1>
    </header>
</template>

<style scoped>
    h1 {
        text-align: center;
    }
</style>