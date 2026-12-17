<script setup>
import { ref } from 'vue';;
import { addEntry } from '@/services/api';
import { useRouter } from 'vue-router';

const router = useRouter();

const form = ref({
    type: 'expense',
    amount: '',
    category: '',
    method: '',
    date: new Date().toISOString().slice(0, 10),
    note: ''
});

const saving = ref(false);
const error = ref('');

async function submit() {
    error.value = '';
    saving.value = true;
    try {
        await addEntry({
            ...form.value,
            amount: Number(form.value.amount),
        });
        router.push('/');
    } catch (e) {
        error.value = 'Could not save. API might not be running';
    } finally {
        saving.value = false;
    }
}
</script>

<template>
    <h2>New</h2>
    <form @submit.prevent="submit">
        <select v-model="form.type">
            <option value="expense">Expense</option>
            <option value="income">Income</option>
        </select>

        <input v-model="form.amount" type="number" step="0.01" min="0.01" placeholder="Amount" required/>
        <input v-model="form.category" placeholder="Category" required>
        <input v-model="form.method" placeholder="Method" required>
        <input v-model="form.date" type="date" required>
        <input v-model="form.note" placeholder="Note (Optional)">
        <button type="submit" :disabled="saving">
            {{ saving ? 'Saving...' : 'Save' }}
        </button>
    </form>

    <p v-if="error"> {{ error }}</p>
</template>