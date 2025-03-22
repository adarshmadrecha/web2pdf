<template>
  <div class="global-indices">
    <h2>Global Indices</h2>
    <p>As of Today at <span class="time">7:31 am</span> in the Morning</p>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>LTP</th>
          <th>Change</th>
          <th>Change %</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="index in indices" :key="index.name">
          <td>
            <span :class="{ 'up': index.change > 0, 'down': index.change < 0 }">
              {{ index.name }}
            </span>
          </td>
          <td>{{ index.ltp }}</td>
          <td :class="{ 'positive': index.change > 0, 'negative': index.change < 0 }">
            {{ index.change > 0 ? '+' : '' }}{{ index.change }}
          </td>
          <td :class="{ 'positive': index.change > 0, 'negative': index.change < 0 }">
            {{ index.changePercent > 0 ? '+' : '' }}{{ index.changePercent }}%
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
const indices = [
  { name: 'GIFT Nifty', ltp: 24132.0, change: 12.0, changePercent: 0.05 },
  { name: 'Dow Jones', ltp: 44722.06, change: -138.25, changePercent: -0.31 },
  { name: 'Nasdaq', ltp: 19060.48, change: -115.10, changePercent: -0.60 },
  { name: 'S&P 500', ltp: 5998.74, change: -22.89, changePercent: -0.38 },
  { name: 'Hang Seng', ltp: 19355.99, change: -10.97, changePercent: -0.06 },
  { name: 'Nikkei 225', ltp: 38068.71, change: -280.35, changePercent: -0.73 },
  { name: 'KOSPI', ltp: 2462.01, change: -42.66, changePercent: -1.70 },
  { name: 'FTSE 100', ltp: 8281.22, change: 6.47, changePercent: 0.08 }
];
</script>

<style scoped>
.global-indices {
  font-family: Arial, sans-serif;
  margin: 20px;
}

.global-indices h2 {
  margin-bottom: 10px;
}

.global-indices .time {
  font-weight: bold;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}

table th,
table td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: left;
}

table th {
  background-color: #f4f4f4;
}

.up {
  color: green;
}

.down {
  color: red;
}

.positive {
  color: green;
}

.negative {
  color: red;
}
</style>