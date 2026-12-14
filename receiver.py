"""Local Flask receiver. Run on your own computer, outside Docker."""
import json
from pathlib import Path
from flask import Flask, jsonify, request

app = Flask(__name__)
FOLDER = Path(__file__).parent / "received"


@app.post("/report")
def report():
    data = request.get_json(silent=True)
    if not data or "summary" not in data:
        return jsonify(error="Invalid report"), 400
    FOLDER.mkdir(exist_ok=True)
    build = int(data.get("buildNumber", 0))
    path = FOLDER / f"report-build-{build}.json"
    path.write_text(json.dumps(data, indent=2))
    s = data["summary"]
    print(f"Build {build}: {s['status'].upper()} - passed {s['passed']}, failed {s['failed']} -> saved {path.name}")
    return jsonify(saved=True)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001)
