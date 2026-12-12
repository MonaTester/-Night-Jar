# Operation Nightjar

An offline React + JavaScript cybersecurity training simulation with separate Red Team and Blue Team operations.

## Run locally

```sh
npm install
npm run dev
```

For a static build that can be opened from `dist/index.html`:

```sh
npm run build
```

## Simulation areas

- **Red Team Range Scanner:** confirm the fictional rules of engagement, reveal pre-scripted hosts, inspect each host's canned service/port-state inventory, and submit a scoped report. This teaches reconnaissance workflow and result interpretation without running Nmap or sending network traffic.
- **Web Range:** search a fictional archive in a local mock website, inspect its simulated input-handling alerts, and (as Blue Team) apply output-encoding and parameterized-query controls, then retest.
- **Blue Team SOC Console:** triage a selectable alert queue, search/filter synthetic authentication, web, endpoint, and backup logs, block a reserved test indicator in a mock firewall, deactivate a fictional account, isolate a mock endpoint, preserve evidence, and restore a gated last-known-good snapshot.
- **OSINT Board:** synthetic clues using a reserved `.invalid` domain; no real people, public lookups, or external requests.
- **Terminal Sim:** Kali-style, CMD, Batch, and PowerShell themes over a mock case filesystem. Practice read-only `ls`, `cat`, `grep`, and related commands against fictional logs; this never launches a shell or reads host files.
- **Inbox & Files:** a no-send phishing tabletop and inert file-metadata triage. No documents, images, macros, or malware are generated.
- **Incident Room:** shared event timeline, mock evidence preservation, and simulated endpoint isolation. No remote access is provided.

The experience is action-led, not a quiz: learners use the mock application and consoles, see simulated outcomes, and can switch roles to investigate and mitigate the same exercise. Action feedback explains the recorded outcome; the Red Team's pre-agreed detection marker appears as a correlated Blue Team alert. Red Team progress advances through scope review and the simulated inventory report; Blue Team progress advances as analysts complete lab controls. Inputs are handled as inert text and fixture logic only; no JavaScript or SQL is run from user input. The range is fictional and offline. It does not run Nmap or any other scanner, scan networks, send messages, use credentials, execute payloads, or transfer data. Red and Blue actions operate only on mock assets and fictional controls.

The client uses React and JavaScript. A server or database is not required for this offline exercise; a Node/Express and MongoDB service could be added later for shared accounts or leaderboards.
