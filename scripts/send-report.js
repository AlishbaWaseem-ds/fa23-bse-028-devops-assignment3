// Sends reports/report.json to the Flask receiver on your computer
const fs = require('fs');
const url = process.env.REPORT_URL || 'http://host.docker.internal:5001/report';

async function main() {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: fs.readFileSync('reports/report.json', 'utf8'),
  });
  console.log(`Receiver replied: ${res.status} ${await res.text()}`);
  if (!res.ok) process.exit(1);
}

main().catch((e) => { console.error('Could not send report:', e.message); process.exit(1); });
