<script setup>
import { ref, onMounted } from 'vue';
import { getEntries, deleteEntry } from '@/services/api'

const expenses = ref([]);
const loading = ref(true);
const error = ref('');

onMounted(async() => {
    try {
        expenses.value = await getEntries();
    } catch (e) {
        error.value = 'Could not load expenses.';
    } finally {
        loading.value = false;
    }
});

async function deleteRow(id) {
  if (!confirm('Delete this entry?')) return;
  try {
    await deleteEntry(id);
    expenses.value = expenses.value.filter(e => e.id !== id);
  } catch (e) {
    console.log(e);
    error.value = 'Could not delete';
  }
}

</script>
<template>
    <h2>Overview</h2>
    <p v-if="loading">Loading...</p>
    <p v-else-if="error">{{ error }}</p>
    <p v-else-if="expenses.length===0">No entries yet</p>
    <table v-else>
        <thead>
            <tr>
                <th>Date</th><th>Category</th><th>Method</th><th>Amount</th><th>Note</th><th></th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="e in expenses" :key="e.id">
                <td>{{ e.date }}</td>
                <td>{{ e.category }}</td>
                <td>{{ e.method }}</td>
                <td :class="e.type">{{ e.type === 'income' ? '+' : '-'}} {{ e.amount }}</td>
                <td>{{ e.note }}</td>
                <td><button @click="deleteRow(e.id)">Delete</button></td>
            </tr>
        </tbody>
    </table>
</template>

<style scoped>
.income { color: green; }
.expense { color: red; }
table {
  border-collapse: collapse;
}
th, td {
  border: 1px solid #ccc;
  padding: 6px 12px;
}
</style>
