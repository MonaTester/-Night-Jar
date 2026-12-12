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

- **Web Range:** the first stop after choosing a team. Search a fictional archive in a local mock website, inspect its simulated input-handling alerts, and (as Blue Team) apply output-encoding and parameterized-query controls, then retest.
- **OSINT Board:** synthetic clues using a reserved `.invalid` domain; no real people, public lookups, or external requests.
- **Terminal Sim:** Kali-style, CMD, Batch, and PowerShell themes over a mock case filesystem. Practice read-only `ls`, `cat`, `grep`, and related commands against fictional logs; this never launches a shell or reads host files.
- **Inbox & Files:** a no-send phishing tabletop and inert file-metadata triage. No documents, images, macros, or malware are generated.
- **Incident Room:** shared event timeline, mock evidence preservation, and simulated endpoint isolation. No remote access is provided.

The experience is action-led, not a quiz: learners use the mock application and console, see the simulated outcome, and can switch roles to investigate and mitigate the same exercise. Inputs are handled as inert text and fixture logic only; no JavaScript or SQL is run from user input. The range is fictional and offline. It does not scan networks, send messages, use credentials, execute payloads, or transfer data. Blue Team actions operate on mock alerts and fictional controls.

The client uses React and JavaScript. A server or database is not required for this offline exercise; a Node/Express and MongoDB service could be added later for shared accounts or leaderboards.
