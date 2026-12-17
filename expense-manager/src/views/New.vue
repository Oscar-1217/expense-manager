<template>
    <h2>New</h2>
    <form>
        <label for="type">Type</label><br>
        <select id="type">
            <option value="income">Income</option>
            <option value="expense">Expense</option>
        </select><br>
        <label for="amount">Amount</label><br>
        <input id="amount" type="number"><br>
        <label for="category">Category</label><br>
        <input id="categor" type="text"><br>
        <label for="method">Method</label><br>
        <input id="method" type="text"><br>
        <label for="date">Date</label><br>
        <input id="date" type="date"><br>
        <label for="note">Note</label><br>
        <input id="note" type="text"><br>
        <input type="submit" value="Submit">
    </form>
</template>