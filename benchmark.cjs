const assert = require('assert');

function generateData(numRecords) {
  const data = [];
  const users = ['userA', 'userB', 'userC', 'userD'];
  for (let i = 0; i < numRecords; i++) {
    const date = new Date();
    date.setDate(date.getDate() - (i % 10)); // spread over 10 days
    data.push({
      created_at: date.toISOString(),
      username: users[i % users.length],
    });
  }
  return data;
}

const data = generateData(10000);

const today = new Date();
const last7Days = Array.from({ length: 7 }, (_, i) => {
  const date = new Date(today);
  date.setDate(date.getDate() - (6 - i));
  return date.toISOString().split('T')[0];
});

function originalImplementation() {
  const recentData = data.filter(recon => {
    if (!recon.created_at) return false;
    const reconDate = new Date(recon.created_at).toISOString().split('T')[0];
    return last7Days.includes(reconDate);
  });

  const usernames = [...new Set(recentData.map(r => r.username || 'Unknown'))];

  const chartData = last7Days.map(date => {
    const dayData = { date };
    usernames.forEach(username => { dayData[username] = 0; });
    recentData.forEach(recon => {
      const reconDate = new Date(recon.created_at).toISOString().split('T')[0];
      if (reconDate === date) {
        const username = recon.username || 'Unknown';
        dayData[username]++;
      }
    });
    return dayData;
  });

  return chartData;
}

function optimizedImplementation() {
  // Pre-calculate date string for fast access and map to counts
  const countMap = {};

  // Initialize countMap for all last 7 days
  last7Days.forEach(date => {
    countMap[date] = {};
  });

  const uniqueUsernames = new Set();

  data.forEach(recon => {
    if (!recon.created_at) return;

    // Fast path date extraction
    let reconDate;
    if (typeof recon.created_at === 'string' && recon.created_at.length >= 10 && /^\d{4}-\d{2}-\d{2}/.test(recon.created_at)) {
      reconDate = recon.created_at.substring(0, 10);
    } else {
      const d = new Date(recon.created_at);
      if (Number.isNaN(d.getTime())) return;
      reconDate = d.toISOString().substring(0, 10);
    }

    if (countMap[reconDate]) {
      const username = recon.username || 'Unknown';
      uniqueUsernames.add(username);
      countMap[reconDate][username] = (countMap[reconDate][username] || 0) + 1;
    }
  });

  const usernames = Array.from(uniqueUsernames);

  const chartData = last7Days.map(date => {
    const dayData = { date };
    usernames.forEach(username => {
      dayData[username] = countMap[date][username] || 0;
    });
    return dayData;
  });

  return { chartData, usernames };
}

// Warmup
for (let i = 0; i < 10; i++) {
  originalImplementation();
  optimizedImplementation();
}

console.time('Original');
const resOriginal = originalImplementation();
console.timeEnd('Original');

console.time('Optimized');
const resOptimized = optimizedImplementation();
console.timeEnd('Optimized');

assert.deepStrictEqual(resOriginal, resOptimized.chartData);
console.log('Results match!');
