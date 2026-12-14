// Adds Jenkins build details to the real test results made by run-tests.js
const fs = require('fs');
const env = process.env;

let results = { tests: [], summary: { total: 0, passed: 0, failed: 0, status: 'error' } };
if (fs.existsSync('test-report.json')) results = JSON.parse(fs.readFileSync('test-report.json', 'utf8'));

const report = {
  jobName: env.JOB_NAME || 'local',
  buildNumber: env.BUILD_NUMBER || '0',
  agentName: env.NODE_NAME || 'local',
  commitSha: env.GIT_COMMIT || 'local',
  timestamp: new Date().toISOString(),
  tests: results.tests,
  summary: results.summary,
};

fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync('reports/report.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
