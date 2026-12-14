# Assignment Submission Portal - Jenkins CI (CSC418 Assignment 3)

Node.js portal (from the lab midterm) tested automatically by Jenkins (Controller + Agent in Docker).

## Run the app and tests (Node 22)
    npm start          # http://localhost:3000
    npm test

## Run the Flask report receiver (on the host, outside Docker)
    python -m venv .venv
    .venv\Scripts\activate          (Linux: source .venv/bin/activate)
    pip install -r requirements.txt
    python receiver.py              # 0.0.0.0:5001, saves to received/

## Start Jenkins
1. In `.env`, check REG (fa23-bse-028).
2. `docker compose up -d controller`, then open http://localhost:8080
3. Set Built-In Node executors to 0.
4. Create node `fa23-bse-028-linux` (same label, 1 executor, WebSocket) and put its secret in `.env`.
5. `docker compose up -d --build agent`
6. Create Pipeline job `fa23-bse-028-assignment-pipeline` (Pipeline script from SCM, branch main).

## Pipeline
Checkout, Environment Check, Install Dependencies, Test, Generate Report, Archive Artifacts, Send Report.
SCM polling runs about every 2 minutes. A failed test marks the build FAILED, and the report is still archived and sent.

`.env` holds a secret and is not pushed to GitHub.
`receiver/receiver.js` and `server.js` `/report` are from the midterm and are not used by this pipeline.
