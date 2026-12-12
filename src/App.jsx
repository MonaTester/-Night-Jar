import { useEffect, useRef, useState } from 'react'
import './App.css'

const NODES = [
  {
    id: 'gateway',
    label: 'Edge Gateway',
    short: 'EDGE',
    sub: 'APP ENTRY',
    position: 'node-gateway',
    detail: 'Offline training app boundary. Contains one deliberately seeded, non-exploitable finding for this exercise.',
  },
  {
    id: 'identity',
    label: 'Identity Hub',
    short: 'ID',
    sub: 'TEST ACCOUNT',
    position: 'node-identity',
    detail: 'Synthetic identity service. Test sessions and sign-in events exist only inside this local scenario.',
  },
  {
    id: 'research',
    label: 'Research Workspace',
    short: 'LAB',
    sub: 'MOCK WORKSPACE',
    position: 'node-research',
    detail: 'Fictional internal workspace. It contains no staff, customer, or production information.',
  },
  {
    id: 'archive',
    label: 'Archive Vault',
    short: 'DATA',
    sub: 'SYNTHETIC RECORDS',
    position: 'node-archive',
    detail: 'A sealed set of made-up records used only to verify that the exercise objective was reached.',
  },
  {
    id: 'sensor',
    label: 'Sentinel SIEM',
    short: 'SIEM',
    sub: 'EVENT CONSOLE',
    position: 'node-sensor',
    detail: 'Mock telemetry console. Exercise events are pre-scripted; this is not connected to a real monitoring system.',
  },
]

const OPERATIONS = {
  red: {
    tag: 'RED TEAM · AUTHORIZED',
    title: 'Red Team / Controlled Assessment',
    code: 'RT-07',
    objectives: [
      'Confirm written scope and stop conditions',
      'Map the synthetic range',
      'Validate the seeded finding at the edge gateway',
      'Review a consented social-engineering tabletop',
      'Trace the approved mock access path',
      'Trigger the harmless detection marker',
      'Verify the synthetic proof record',
      'Submit a responsible finding report',
    ],
    actions: [
      {
        title: 'Confirm scope & rules of engagement',
        target: null,
        description: 'Review the approved assets, exercise window, stop conditions, and response contact before touching the range.',
        log: 'Scope confirmed. Only synthetic range N-07 is authorized; stop conditions and escalation contact reviewed.',
        source: 'OPERATOR',
      },
      {
        title: 'Map the rehearsal environment',
        target: null,
        description: 'Reveal the fictional network layout and choose the named assets in your approved test path.',
        log: 'Synthetic topology mapped. Five fictional nodes revealed; no network discovery was performed.',
        source: 'RANGE',
      },
      {
        title: 'Validate the seeded finding',
        target: 'gateway',
        description: 'Use the built-in scenario check to confirm the deliberately seeded issue. No exploit payload or live request is run.',
        log: 'Seeded training finding confirmed at the mock gateway. Validation stayed inside the exercise boundary.',
        source: 'RANGE',
        type: 'warning',
      },
      {
        title: 'Review the social-engineering tabletop',
        target: null,
        description: 'Play a pre-written role-play in which a staff member reports a suspicious request. No message is sent and no person or credential is targeted.',
        log: 'Human-factor tabletop completed with the safety observer. No message was sent; the mock report was recorded.',
        source: 'EXERCISE',
      },
      {
        title: 'Trace the approved access path',
        target: 'identity',
        description: 'Advance the abstract privilege and lateral-movement concept path through synthetic nodes. This is a visual simulation, not an access technique.',
        log: 'Approved mock path advanced to the synthetic identity node. No credentials were used or collected.',
        source: 'RANGE',
        type: 'warning',
      },
      {
        title: 'Trigger the harmless detection marker',
        target: 'research',
        description: 'Emit a pre-arranged telemetry marker so the exercise can assess whether the defender detects and responds.',
        log: 'Benign, pre-agreed exercise marker emitted. Defender telemetry updated; no message or payload was sent.',
        source: 'RANGE',
        type: 'alert',
      },
      {
        title: 'Verify the synthetic proof record',
        target: 'archive',
        description: 'Check only the scenario’s fictional proof flag. Nothing is downloaded, copied, or transferred.',
        log: 'Synthetic proof flag verified in place. No real or synthetic files were copied or moved.',
        source: 'RANGE',
      },
      {
        title: 'Submit the assessment report',
        target: null,
        description: 'Document scope, the seeded finding, minimal evidence, exercise detection, and a practical remediation.',
        log: 'Finding report submitted to the exercise lead with scope, evidence, and remediation notes.',
        source: 'REPORT',
      },
    ],
    debriefTitle: 'Assessment delivered.',
    debriefText: 'You completed an authorized assessment loop: scoped the work, validated a seeded issue, simulated a controlled path, and reported the result without touching real systems or data.',
  },
  blue: {
    tag: 'BLUE TEAM · INCIDENT RESPONSE',
    title: 'Blue Team / Security Operations',
    code: 'BT-07',
    objectives: [
      'Triage the synthetic sign-in alert',
      'Correlate context with exercise intelligence',
      'Contain the affected test session',
      'Preserve the event timeline',
      'Harden the seeded weakness',
      'Validate recovery and close the incident',
    ],
    actions: [
      {
        title: 'Triage the sign-in alert',
        target: 'identity',
        description: 'Review the synthetic sign-in event, check context, and classify it using the exercise playbook.',
        log: 'Alert triaged: the unusual sign-in is linked to the authorized exercise window. Severity set to contained simulation.',
        source: 'SOC',
        type: 'warning',
      },
      {
        title: 'Correlate exercise intelligence',
        target: 'sensor',
        description: 'Compare the event with the supplied exercise brief and mock telemetry. Confirm what is known before acting.',
        log: 'Exercise intelligence correlated with the mock SIEM timeline. Indicator belongs to the pre-authorized simulation.',
        source: 'INTEL',
      },
      {
        title: 'Contain the test session',
        target: 'identity',
        description: 'Apply the playbook’s simulated containment to the fictional test session and notify the response lead.',
        log: 'Synthetic test session contained in the simulation. No real accounts were disabled.',
        source: 'IR',
        type: 'alert',
      },
      {
        title: 'Preserve the evidence timeline',
        target: 'sensor',
        description: 'Secure the relevant mock events and document a clear timeline before changing the environment.',
        log: 'Exercise event timeline preserved and action notes recorded for the incident lead.',
        source: 'FORENSICS',
      },
      {
        title: 'Harden the exposed path',
        target: 'gateway',
        description: 'Apply the scenario’s patch and least-privilege control through the mock change process.',
        log: 'Seeded training weakness remediated in the mock change window; access reduced to least privilege.',
        source: 'HARDENING',
      },
      {
        title: 'Validate recovery & close',
        target: 'archive',
        description: 'Verify the synthetic service is healthy, confirm the exercise indicator is contained, then close with a debrief.',
        log: 'Recovery checks passed in the fictional range. Incident closed with evidence and remediation notes.',
        source: 'IR',
      },
    ],
    debriefTitle: 'Incident contained.',
    debriefText: 'You triaged an alert, correlated mock intelligence, contained the exercise session, preserved evidence, and hardened the seeded weakness. The range is ready for the debrief.',
  },
}

const EDGES = [
  { id: 'gateway-identity', from: 'gateway', to: 'identity', path: 'M92 154 L250 87' },
  { id: 'identity-research', from: 'identity', to: 'research', path: 'M250 87 L405 205' },
  { id: 'research-archive', from: 'research', to: 'archive', path: 'M405 205 L545 122' },
  { id: 'identity-sensor', from: 'identity', to: 'sensor', path: 'M250 87 L290 303' },
  { id: 'research-sensor', from: 'research', to: 'sensor', path: 'M405 205 L290 303' },
]

const INITIAL_BLUE_LOGS = [
  { time: '09:14:03', source: 'IDENTITY', text: 'Unusual sign-in recorded for synthetic exercise account.', type: 'warning' },
  { time: '09:14:06', source: 'SENTINEL', text: 'New-device event correlated to the Northstar training range.', type: 'alert' },
  { time: '09:14:12', source: 'RANGE', text: 'Authorized joint exercise N-07 is active.', type: 'normal' },
  { time: '09:14:16', source: 'WEB RANGE', text: 'Inert input-handling fixture flagged for analyst review.', type: 'warning' },
  { time: '09:14:19', source: 'DATA RANGE', text: 'Synthetic search fixture returned unexpected sample rows.', type: 'warning' },
]

function createGame(team) {
  return {
    team,
    stage: 0,
    progressByTeam: { red: 0, blue: 0 },
    score: 0,
    turns: 0,
    reward: 0,
    selected: team === 'red' ? 'gateway' : 'identity',
    mapped: false,
    marked: [],
    sandbox: {
      domInspected: false,
      xssObserved: team === 'blue',
      sqlObserved: team === 'blue',
      xssMitigated: false,
      sqlMitigated: false,
      clues: [],
      inboxReviewed: false,
      phishingReported: false,
      artifactReviewed: false,
      artifactQuarantined: false,
      endpointIsolated: false,
      evidencePreserved: false,
      intelCorrelated: false,
      tabletopReviewed: false,
      terminalHistory: [],
      webSearch: null,
    },
    blueBriefed: team === 'blue',
    logs: team === 'blue'
      ? [...INITIAL_BLUE_LOGS]
      : [{ time: '09:14:00', source: 'RANGE', text: 'Isolated fictional environment ready. Awaiting operator scope review.', type: 'normal' }],
  }
}

function clockFor(turns) {
  const seconds = 14 * 60 + turns * 47
  const hours = 9 + Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainder = seconds % 60
  return [hours, minutes, remainder].map((value) => String(value).padStart(2, '0')).join(':')
}

function App() {
  const [chosenTeam, setChosenTeam] = useState(null)
  const [game, setGame] = useState(null)
  const [activeTab, setActiveTab] = useState('mission')

  const operation = game ? OPERATIONS[game.team] : null
  const action = operation?.actions[game.stage]
  const complete = Boolean(operation && game.stage >= operation.actions.length)
  const revealMap = game?.team === 'blue' || game?.mapped
  const progress = operation ? Math.round((game.stage / operation.objectives.length) * 100) : 0

  function startGame() {
    if (chosenTeam) {
      setActiveTab('web')
      setGame(createGame(chosenTeam))
    }
  }

  function switchTeam(team) {
    setGame((current) => {
      if (!current || current.team === team) return current
      const needsBlueBrief = team === 'blue' && !current.blueBriefed
      const turns = needsBlueBrief ? current.turns + 1 : current.turns
      const logs = needsBlueBrief
        ? [...current.logs, ...INITIAL_BLUE_LOGS.map((item) => ({ ...item, time: clockFor(turns) }))]
        : current.logs
      return {
        ...current,
        team,
        stage: current.progressByTeam[team],
        selected: team === 'red' ? 'gateway' : 'identity',
        turns,
        reward: 0,
        blueBriefed: current.blueBriefed || team === 'blue',
        logs,
      }
    })
  }

  function recordLabAction(source, text, type = 'normal', sandboxChanges = {}) {
    setGame((current) => {
      if (!current) return current
      const turns = current.turns + 1
      return {
        ...current,
        turns,
        score: current.score + 25,
        reward: 25,
        sandbox: { ...current.sandbox, ...sandboxChanges },
        logs: [...current.logs, { time: clockFor(turns), source, text, type }],
      }
    })
  }

  function recordTerminalCommand(command, output) {
    setGame((current) => {
      if (!current) return current
      const turns = current.turns + 1
      const earned = !output.startsWith('BLOCKED:') && !current.sandbox.terminalHistory.some((entry) => entry.command.toLowerCase() === command.toLowerCase())
      const reward = earned ? 5 : 0
      return {
        ...current,
        turns,
        score: current.score + reward,
        reward,
        sandbox: {
          ...current.sandbox,
          terminalHistory: [...current.sandbox.terminalHistory, { command, output }],
        },
        logs: [...current.logs, {
          time: clockFor(turns),
          source: 'MOCK TERMINAL',
          text: `Read-only simulation command "${command || 'unknown'}" returned a canned response.`,
          type: 'normal',
        }],
      }
    })
  }

  function selectNode(nodeId) {
    if (!game) return
    if (game.team === 'red' && !game.mapped) {
      setGame((current) => ({
        ...current,
        logs: [...current.logs, {
          time: clockFor(current.turns),
          source: 'RANGE',
          text: 'Node interaction blocked until the authorized range is mapped.',
          type: 'warning',
        }],
      }))
      return
    }
    setGame((current) => ({ ...current, selected: nodeId }))
  }

  function performAction() {
    if (!game || !action || (action.target && game.selected !== action.target)) return
    setGame((current) => {
      const currentAction = OPERATIONS[current.team].actions[current.stage]
      const nextStage = current.stage + 1
      const marked = new Set(current.marked)
      const logs = [...current.logs]

      if (currentAction.target) marked.add(currentAction.target)
      if (current.team === 'red' && current.stage === 4) marked.add('gateway')
      logs.push({
        time: clockFor(current.turns + 1),
        source: currentAction.source,
        text: currentAction.log,
        type: currentAction.type || 'normal',
      })
      if (current.team === 'red' && nextStage === 6) {
        logs.push({
          time: clockFor(current.turns + 1),
          source: 'SENTINEL',
          text: 'Mock detection rule observed the exercise marker. Blue-team telemetry updated.',
          type: 'alert',
        })
      }

      return {
        ...current,
        stage: nextStage,
        progressByTeam: { ...current.progressByTeam, [current.team]: nextStage },
        score: current.score + 100,
        reward: 100,
        turns: current.turns + 1,
        mapped: current.team === 'red' && current.stage === 1 ? true : current.mapped,
        marked: [...marked],
        logs,
      }
    })
  }

  if (!game) {
    return (
      <div className="app-shell">
        <Header />
        <main className="intro">
          <section className="intro-hero">
            <div className="intro-copy">
              <div className="eyebrow">Northstar Archive · joint exercise 07</div>
              <h1>Operation<br /><span>Nightjar.</span></h1>
              <p>A controlled exercise is underway. Step into the security operations room, work a fictional network, and see how your decisions shape the incident.</p>
            </div>
            <Radar />
          </section>

          <section className="briefing" aria-labelledby="team-choice-title">
            <div className="briefing-head">
              <div><div className="eyebrow">Choose your seat</div><h2 id="team-choice-title">Which side of the exercise?</h2></div>
              <span className="stamp">SIM CLOCK STANDING BY</span>
            </div>
            <div className="team-cards">
              <TeamCard
                team="red"
                selected={chosenTeam === 'red'}
                onSelect={() => setChosenTeam('red')}
                title="Red Team · Authorized tester"
                description="Work directly in a fictional web range, inspect a seeded application weakness, and trace the exercise through a safe operator console."
                skills="SKILLS · VULN ASSESSMENT · TTP EMULATION · THREAT INTEL · SCRIPTING LITERACY"
                roles="ROLES · RED TEAM OPERATOR · ETHICAL HACKER · PEN TESTER · SOCIAL ENGINEERING SPECIALIST"
              />
              <TeamCard
                team="blue"
                selected={chosenTeam === 'blue'}
                onSelect={() => setChosenTeam('blue')}
                title="Blue Team · Incident responder"
                description="Investigate synthetic logs, find the seeded application issue, contain a mock incident, and apply defensive fixes in the sandbox."
                skills="SKILLS · LOG ANALYSIS · RISK · DETECTION · FORENSICS · HARDENING"
                roles="ROLES · SOC ANALYST · INCIDENT RESPONDER · THREAT HUNTER · SECURITY ENGINEER"
              />
            </div>
            <div className="safe-note">
              <span aria-hidden="true">◆</span>
              <span><strong>Rules of engagement:</strong> This range is fictional and offline. Red-team actions are pre-scripted simulations against synthetic assets—no real targets, credentials, payloads, or data movement.</span>
            </div>
            <div className="launch-row">
              <span>{chosenTeam ? `${chosenTeam === 'red' ? 'Red Team' : 'Blue Team'} selected · enter the isolated exercise.` : 'Choose a team to review its operation.'}</span>
              <button className="primary" type="button" disabled={!chosenTeam} onClick={startGame}>Enter the range&nbsp; →</button>
            </div>
          </section>
        </main>
      </div>
    )
  }

  const metricValues = game.team === 'red'
    ? [
        ['RANGE', complete ? 'SECURED' : 'ISOLATED'],
        ['PROOF FLAG', game.stage >= 7 ? 'VERIFIED' : 'SEALED'],
        ['OBJECTIVES', `${game.stage}/${operation.objectives.length}`],
      ]
    : [
        ['ALERTS', game.stage >= 3 ? 'CONTAINED' : '1 ACTIVE'],
        ['EVIDENCE', game.stage >= 4 ? 'SEALED' : 'PENDING'],
        ['RANGE', complete ? 'SECURED' : 'ISOLATED'],
      ]

  const tabs = [
    { id: 'mission', label: 'MISSION BOARD', icon: '01' },
    { id: 'web', label: 'WEB RANGE', icon: '02' },
    { id: 'intel', label: 'OSINT BOARD', icon: '03' },
    { id: 'terminal', label: 'TERMINAL SIM', icon: '04' },
    { id: 'inbox', label: 'INBOX + FILES', icon: '05' },
    { id: 'incident', label: 'INCIDENT ROOM', icon: '06' },
  ]

  return (
    <div className={`app-shell simulator-shell team-${game.team}`}>
      <header className="hud">
        <div className="hud-brand"><Header compact /><span className={`team-tag ${game.team}`}>{operation.tag}</span></div>
        <div className="hud-controls">
          <span className="clock">{clockFor(game.turns)}</span>
          <span className="score">SCORE <b>{String(game.score).padStart(3, '0')}</b></span>
          <div className="role-switch" aria-label="Switch exercise team">
            <button type="button" aria-pressed={game.team === 'red'} onClick={() => switchTeam('red')}>RED</button>
            <button type="button" aria-pressed={game.team === 'blue'} onClick={() => switchTeam('blue')}>BLUE</button>
          </div>
          <button className="quiet-button" type="button" onClick={() => setGame(null)}>EXIT EXERCISE</button>
        </div>
      </header>
      <h1 className="operation-title">{operation.title}<span>IN PROGRESS</span></h1>
      {game.reward > 0 && (
        <div className="xp-toast" key={game.turns} role="status">
          <span>SIMULATION ACTION RECORDED</span><strong>+{game.reward} XP</strong>
        </div>
      )}

      <nav className="range-tabs" aria-label="Training simulation areas">
        {tabs.map((tab) => (
          <button key={tab.id} type="button" className={activeTab === tab.id ? 'active' : ''} aria-pressed={activeTab === tab.id} onClick={() => setActiveTab(tab.id)}>
            <span>{tab.icon}</span>{tab.label}
            {tab.id === 'incident' && game.logs.length > INITIAL_BLUE_LOGS.length && <i>{game.logs.length - INITIAL_BLUE_LOGS.length}</i>}
          </button>
        ))}
      </nav>

      {activeTab === 'mission' ? <main className="game-grid">
        <section className="panel objectives-panel">
          <PanelHeading title="Operation objectives" code={operation.code} />
          <ol className="objective-list">
            {operation.objectives.map((objective, index) => {
              const done = index < game.stage
              const current = index === game.stage
              return (
                <li className={`objective ${done ? 'done' : ''} ${current ? 'current' : ''}`} key={objective}>
                  <span className="objective-mark">{done ? '✓' : current ? '›' : String(index + 1).padStart(2, '0')}</span>
                  <span>{objective}</span>
                </li>
              )
            })}
          </ol>
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
          <div className="progress-caption"><span>{game.stage} / {operation.objectives.length}</span><span>COMPLETE</span></div>
          <div className="metric-grid">
            {metricValues.map(([label, value]) => <Metric key={label} label={label} value={value} />)}
          </div>
        </section>

        <section className="panel map-panel">
          <div className="section-head"><span className="panel-title">Synthetic environment</span><span className="panel-code">{revealMap ? 'RANGE ISOLATED' : 'MAP UNMAPPED'}</span></div>
          <div className="network-map" aria-label="Interactive fictional network map">
            <svg className="map-lines" viewBox="0 0 640 360" preserveAspectRatio="none" aria-hidden="true">
              {EDGES.map((edge) => (
                <path
                  key={edge.id}
                  d={edge.path}
                  className={game.marked.includes(edge.from) && game.marked.includes(edge.to) ? 'active' : ''}
                />
              ))}
            </svg>
            <NetworkFX team={game.team} beat={game.turns} detected={game.logs.some((item) => item.type === 'alert')} />
            {NODES.map((node) => {
              const fogged = game.team === 'red' && !game.mapped
              const selected = game.selected === node.id
              const marked = game.marked.includes(node.id)
              const alert = node.id === 'sensor' && game.logs.some((item) => item.type === 'alert')
              return (
                <button
                  type="button"
                  key={node.id}
                  className={`map-node ${node.position} ${selected ? 'selected' : ''} ${marked ? 'marked' : ''} ${alert ? 'alert' : ''} ${fogged ? 'fogged' : ''}`}
                  aria-label={fogged ? 'Unmapped fictional node' : `${node.label}: ${node.detail}`}
                  aria-pressed={selected}
                  onClick={() => selectNode(node.id)}
                >
                  <span className="node-core">{fogged ? '?' : node.short}</span>
                  <span className="node-label">{fogged ? 'UNMAPPED' : node.label}</span>
                  <span className="node-sub">{fogged ? 'RANGE NODE' : node.sub}</span>
                </button>
              )
            })}
          </div>
          <div className="map-legend">
            <span><i className="legend-dot" /> SELECTED</span>
            <span><i className="legend-dot marked-dot" /> VERIFIED</span>
            <span><i className="legend-dot alert-dot" /> EXERCISE SIGNAL</span>
          </div>
          <div className="selected-readout">
            <strong>{revealMap ? NODES.find((node) => node.id === game.selected).label : 'Unmapped node'}</strong>
            <span>{revealMap ? NODES.find((node) => node.id === game.selected).detail : 'Confirm scope and map the fictional range before interacting.'}</span>
          </div>
        </section>

        <section className="panel events-panel">
          <div className="section-head"><span className="panel-title">Exercise telemetry</span><span className="feed-count">{game.logs.length} EVENT{game.logs.length === 1 ? '' : 'S'}</span></div>
          <ol className="feed-list" aria-live="polite">
            {game.logs.map((item, index) => (
              <li className={`feed-entry ${item.type || 'normal'}`} key={`${item.time}-${item.source}-${index}`}>
                <time>{item.time}</time><span className="feed-source">{item.source}</span>{item.text}
              </li>
            ))}
          </ol>
        </section>

        <section className="panel action-panel" aria-live="polite">
          {complete ? (
            <div className="debrief">
              <div className="eyebrow">Exercise debrief · all objectives complete</div>
              <h2>{operation.debriefTitle}</h2>
              <p>{operation.debriefText}</p>
              <button className="primary" type="button" onClick={startGame}>Run this exercise again</button>
            </div>
          ) : (
            <>
              <div className="action-head">
                <div><h2>{game.team === 'red' ? 'Operator action' : 'Analyst action'}</h2><p>{game.team === 'red' ? 'Perform only the approved, pre-scripted range operation.' : 'Use the incident playbook to investigate and protect the range.'}</p></div>
                <span>STEP {String(game.stage + 1).padStart(2, '0')} / {String(operation.actions.length).padStart(2, '0')}</span>
              </div>
              <div className="action-card">
                <div className="action-icon" aria-hidden="true">{game.team === 'red' ? 'R' : 'B'}{game.stage + 1}</div>
                <div className="action-copy">
                  <strong>{action.title}</strong>
                  <p>{action.description}</p>
                  <small>TARGET · {action.target ? NODES.find((node) => node.id === action.target).label : 'NO NODE REQUIRED'}</small>
                </div>
                <button className="action-button" type="button" disabled={Boolean(action.target && game.selected !== action.target)} onClick={performAction}>Run simulation&nbsp; →</button>
              </div>
              <div className="action-foot">
                <span>{game.team === 'red' ? 'AUTHORIZED RANGE' : 'DEFENSE CONSOLE READY'}</span>
                <small>{action.target && game.selected !== action.target ? `Select ${NODES.find((node) => node.id === action.target).label} on the map to enable this action.` : 'This advances only the fictional exercise state.'}</small>
              </div>
            </>
          )}
        </section>
      </main> : (
        <LabWorkspace
          tab={activeTab}
          game={game}
          onAction={recordLabAction}
          onTerminalCommand={recordTerminalCommand}
        />
      )}
      <footer className="game-footer">SCRIPTED TRAINING RANGE · ALL HOSTS AND EVENTS ARE FICTIONAL · NO LIVE NETWORK ACCESS</footer>
    </div>
  )
}

function Header({ compact = false }) {
  return (
    <div className={`brandbar ${compact ? 'compact' : ''}`}>
      <span className="brand-glyph" aria-hidden="true">N</span>
      <strong>NIGHTJAR <i>/</i> CYBER RANGE</strong>
      {!compact && <span className="offline"><i /> OFFLINE SIMULATION</span>}
    </div>
  )
}

function Radar() {
  return (
    <div className="radar" aria-hidden="true">
      <div className="radar-grid" /><div className="radar-sweep" /><div className="radar-blip" />
      <div className="radar-label"><span>RANGE N-07</span><span>ISOLATED</span></div>
    </div>
  )
}

function TeamCard({ team, selected, onSelect, title, description, skills, roles }) {
  return (
    <button className={`team-card ${team} ${selected ? 'selected' : ''}`} data-team={team} type="button" aria-pressed={selected} onClick={onSelect}>
      <div className="team-card-heading"><span className="team-mark">{team === 'red' ? 'R' : 'B'}</span><h3>{title}</h3></div>
      <TeamVisual team={team} />
      <p>{description}</p>
      <div className="team-meta">{skills}</div>
      <div className="team-meta">{roles}</div>
    </button>
  )
}

function TeamVisual({ team }) {
  return (
    <div className={`team-visual ${team}`} aria-hidden="true">
      <svg viewBox="0 0 420 92" preserveAspectRatio="xMidYMid slice">
        {team === 'red' ? (
          <>
            <circle className="art-orbit orbit-outer" cx="210" cy="46" r="37" />
            <circle className="art-orbit orbit-inner" cx="210" cy="46" r="23" />
            <path className="art-route" d="M28 66 L115 66 L160 25 L210 46 L269 25 L310 66 L392 66" />
            <circle className="art-node" cx="115" cy="66" r="4" />
            <circle className="art-node" cx="210" cy="46" r="5" />
            <circle className="art-node" cx="310" cy="66" r="4" />
            <circle className="art-runner" cx="35" cy="66" r="3" />
          </>
        ) : (
          <>
            <circle className="art-orbit orbit-outer" cx="210" cy="46" r="38" />
            <path className="art-shield" d="M210 12 L239 23 L236 51 Q229 69 210 80 Q191 69 184 51 L181 23 Z" />
            <path className="art-shield-inner" d="M197 45 L207 55 L225 35" />
            <circle className="art-node" cx="103" cy="46" r="4" />
            <circle className="art-node" cx="317" cy="46" r="4" />
            <path className="art-route" d="M25 46 L103 46 M317 46 L395 46" />
          </>
        )}
      </svg>
      <span>{team === 'red' ? 'AUTHORIZED OPERATOR // RANGE 07' : 'DEFENSE CONSOLE // ALERTS LIVE'}</span>
    </div>
  )
}

function NetworkFX({ team, beat, detected }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return undefined

    const points = [
      { x: 0.15, y: 0.43 },
      { x: 0.39, y: 0.24 },
      { x: 0.63, y: 0.57 },
      { x: 0.85, y: 0.34 },
      { x: 0.45, y: 0.84 },
    ]
    const links = [[0, 1], [1, 2], [2, 3], [1, 4], [2, 4]]
    const motes = Array.from({ length: 34 }, (_, index) => ({
      x: ((index * 71) % 997) / 997,
      y: ((index * 137) % 991) / 991,
      phase: index * 1.7,
    }))
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const accent = team === 'red' ? '#ff887f' : '#70d9ee'
    let width = 0
    let height = 0
    let frame = 0
    let observer

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = bounds.width
      height = bounds.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time) => {
      context.clearRect(0, 0, width, height)
      const scaled = points.map((point) => ({ x: point.x * width, y: point.y * height }))
      const pulseColor = detected ? '#ff887f' : accent

      context.lineWidth = 1
      context.setLineDash([3, 8])
      links.forEach(([from, to], index) => {
        const start = scaled[from]
        const end = scaled[to]
        context.strokeStyle = `rgba(112, 190, 207, ${0.17 + Math.sin(time * 0.001 + index) * 0.05})`
        context.beginPath()
        context.moveTo(start.x, start.y)
        context.lineTo(end.x, end.y)
        context.stroke()

        const progress = (time * 0.00012 + index * 0.23 + beat * 0.08) % 1
        const x = start.x + (end.x - start.x) * progress
        const y = start.y + (end.y - start.y) * progress
        context.setLineDash([])
        context.beginPath()
        context.fillStyle = pulseColor
        context.shadowBlur = 13
        context.shadowColor = pulseColor
        context.arc(x, y, 2 + Math.sin(time * 0.006 + index) * 0.7, 0, Math.PI * 2)
        context.fill()
        context.shadowBlur = 0
        context.setLineDash([3, 8])
      })
      context.setLineDash([])

      scaled.forEach((point, index) => {
        const radius = 8 + ((Math.sin(time * 0.002 + index * 1.8) + 1) * 3)
        context.beginPath()
        context.strokeStyle = index === 4 && detected ? 'rgba(255,136,127,.56)' : 'rgba(112,217,238,.32)'
        context.lineWidth = 1
        context.arc(point.x, point.y, radius, 0, Math.PI * 2)
        context.stroke()
        context.beginPath()
        context.fillStyle = index === 4 && detected ? '#ff887f' : 'rgba(156,226,237,.75)'
        context.shadowBlur = 10
        context.shadowColor = context.fillStyle
        context.arc(point.x, point.y, 1.7, 0, Math.PI * 2)
        context.fill()
        context.shadowBlur = 0
      })

      motes.forEach((mote) => {
        const shimmer = 0.15 + (Math.sin(time * 0.0015 + mote.phase) + 1) * 0.17
        context.fillStyle = `rgba(160,211,222,${shimmer})`
        context.fillRect(mote.x * width, mote.y * height, 1, 1)
      })

      const scanY = (time * 0.025 + beat * 23) % (height + 40) - 20
      const scan = context.createLinearGradient(0, scanY - 16, 0, scanY + 16)
      scan.addColorStop(0, 'rgba(112,217,238,0)')
      scan.addColorStop(0.5, 'rgba(112,217,238,.08)')
      scan.addColorStop(1, 'rgba(112,217,238,0)')
      context.fillStyle = scan
      context.fillRect(0, scanY - 16, width, 32)

      if (!reducedMotion) frame = requestAnimationFrame(draw)
    }

    resize()
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(resize)
      observer.observe(canvas)
    } else {
      window.addEventListener('resize', resize)
    }
    if (reducedMotion) draw(0)
    else frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [team, beat, detected])

  return <canvas ref={canvasRef} className="network-fx" aria-hidden="true" />
}

const OSINT_CLUES = [
  { id: 'range-domain', title: 'Reserved domain', detail: 'northstar.training.invalid is reserved for this local exercise. It has no public website or live ownership record.' },
  { id: 'maintenance', title: 'Exercise notice', detail: 'A fictional status notice lists a 09:00–10:00 training window. Treat it as scope context, not a real service schedule.' },
  { id: 'role-alias', title: 'Synthetic role alias', detail: 'The mock contact is security.exercise@northstar.training.invalid. It is not a deliverable email address.' },
  { id: 'asset-note', title: 'Asset boundary', detail: 'The exercise brief names only the five nodes displayed on the range map. Similar names do not extend authorization.' },
]

const VIRTUAL_FILES = {
  'brief.txt': [
    'NORTHSTAR EXERCISE N-07',
    'Scope: fictional range only. No external hosts or accounts.',
    'Task: investigate the unusual synthetic sign-in and web application alert.',
    'Stop condition: leave the mock environment and report any unexpected behavior.',
  ],
  'auth.log': [
    '09:14:03 user=exercise-user event=sign_in result=success source=training-vpn',
    '09:14:03 user=exercise-user event=new_device result=review_required source=simulated',
    '09:14:06 user=exercise-user event=session_check result=passed source=exercise-console',
  ],
  'web.log': [
    '09:13:58 app=archive action=search result=one_row mode=training',
    '09:14:16 app=archive event=input_boundary_review result=flagged fixture=output',
    '09:14:19 app=archive event=input_boundary_review result=flagged fixture=query',
  ],
  'controls.txt': [
    'Output context: encode untrusted text before display.',
    'Query context: use parameterized statements and least-privilege data access.',
    'Incident response: preserve a timeline before containment changes.',
  ],
}

function runSafeTerminalCommand(input, history) {
  if (/[;&|`$<>]/.test(input)) {
    return 'BLOCKED: this offline console does not support command chaining, redirection, variables, or shell execution.'
  }

  const tokens = input.match(/"[^"]*"|'[^']*'|\S+/g) || []
  const args = tokens.map((token) => token.replace(/^["']|["']$/g, ''))
  const verb = (args.shift() || '').toLowerCase()
  const fileName = (value) => {
    const path = value.replace(/\\/g, '/')
    if (path.includes('..') || path.includes(':')) return null
    const name = path.replace(/^\.\/|^\/case\//, '')
    return Object.prototype.hasOwnProperty.call(VIRTUAL_FILES, name) ? name : null
  }
  const allFiles = Object.keys(VIRTUAL_FILES).join('\n')

  if (verb === 'help') return 'Mock case commands: pwd · whoami · ls (dir) · cat FILE (type/Get-Content) · grep TERM FILE (Select-String) · map · history'
  if (verb === 'pwd' || verb === 'get-location') return '/case'
  if (verb === 'whoami') return 'range\\exercise-operator (fictional local identity)'
  if (verb === 'ls' || verb === 'dir' || verb === 'get-childitem') {
    const path = args[0]
    return !path || path === '.' || path === '/case' || path === '.\\'
      ? allFiles
      : 'BLOCKED: the mock filesystem contains only /case.'
  }
  if (verb === 'map') return 'EDGE-GW → ID-HUB → RESEARCH-LAB → ARCHIVE-VAULT | SENTINEL-SIEM monitors synthetic events.'
  if (verb === 'history') return history.map((entry) => entry.command).concat(input).join('\n')
  if (verb === 'cat' || verb === 'type' || verb === 'get-content') {
    const name = fileName(args[0] || '')
    return name ? VIRTUAL_FILES[name].join('\n') : 'BLOCKED: choose a listed file inside the mock /case directory.'
  }
  if (verb === 'grep' || verb === 'findstr' || verb === 'select-string') {
    const term = args[0]
    const name = fileName(args[1] || '')
    if (!term || !name) return 'Usage: grep TERM FILE (search is literal and limited to mock case files).'
    const matches = VIRTUAL_FILES[name].filter((line) => line.toLowerCase().includes(term.toLowerCase()))
    return matches.length ? matches.join('\n') : 'No matching lines in this mock file.'
  }
  return 'BLOCKED: command is not available in the virtual case console. Type help for supported, read-only commands.'
}

function LabWorkspace({ tab, game, onAction, onTerminalCommand }) {
  const [shell, setShell] = useState('kali')
  const [command, setCommand] = useState('')
  const [webQuery, setWebQuery] = useState(game.sandbox.webSearch?.query || 'archive')
  const sandbox = game.sandbox
  const titles = {
    web: ['Live exercise sandbox', 'Use the fictional application and its local tools. Your inputs affect only this simulation.'],
    intel: ['Synthetic OSINT Board', 'Connect fictional clues without querying real people or services.'],
    terminal: ['Mock Case Console', 'Use terminal-style commands to investigate a fictional case filesystem and its synthetic logs.'],
    inbox: ['Inbox & Artifact Triage', 'Practice spotting a simulated lure and classifying inert file metadata.'],
    incident: ['Incident Response Room', 'Respond to shared exercise events using mock containment controls.'],
  }
  const [title, subtitle] = titles[tab]

  function runTerminal(event) {
    event.preventDefault()
    const entered = command.trim().slice(0, 80)
    if (!entered) return
    const output = runSafeTerminalCommand(entered, sandbox.terminalHistory)
    onTerminalCommand(entered, output)
    setCommand('')
  }

  function runMockSearch(event) {
    event.preventDefault()
    const query = webQuery.trim().slice(0, 80)
    if (!query) return

    const boundaryMarker = /['"]/.test(query)
    const markupMarker = /[<>]/.test(query)
    const allRecords = [
      'Field notes · synthetic record',
      'Archive index · synthetic record',
      'Research memo · synthetic record',
    ]
    const matches = boundaryMarker && !sandbox.sqlMitigated
      ? allRecords
      : allRecords.filter((record) => record.toLowerCase().includes(query.toLowerCase()))
    const outputRisk = markupMarker && !sandbox.xssMitigated
    const queryRisk = boundaryMarker && !sandbox.sqlMitigated
    const webSearch = { query, matches, outputRisk, queryRisk }
    const message = outputRisk || queryRisk
      ? 'The mock app flagged an input-boundary anomaly. This fixture models unsafe handling; the value stayed inert and no code or query ran.'
      : `The mock app returned ${matches.length} synthetic result${matches.length === 1 ? '' : 's'} using its current safety controls.`

    onAction('WEB APP', message, outputRisk || queryRisk ? 'warning' : 'normal', {
      webSearch,
      ...(outputRisk ? { xssObserved: true } : {}),
      ...(queryRisk ? { sqlObserved: true } : {}),
    })
  }

  const prompt = shell === 'kali' ? 'range@nightjar:~$' : shell === 'powershell' ? 'PS RANGE>' : 'C:\\RANGE>'

  return (
    <main className={`lab-workspace lab-${tab}`}>
      <header className="lab-header">
        <div><div className="eyebrow">Nightjar training range · local only</div><h2>{title}</h2><p>{subtitle}</p></div>
        <span className="local-stamp"><i /> NO EXTERNAL CONNECTION</span>
      </header>

      {tab === 'web' && (
        <div className="web-lab-grid">
          <section className="browser-window">
            <div className="browser-chrome">
              <span className="browser-lights"><i /><i /><i /></span>
              <span className="browser-address"><b>⌑</b> https://northstar.training.invalid/portal</span>
              <span className="browser-local">LOCAL FIXTURE</span>
            </div>
            <div className="mock-site">
              <nav className="mock-site-nav"><strong>NORTHSTAR</strong><span>ARCHIVE PORTAL</span><span className="mock-nav-right">TRAINING BUILD · 0.7</span></nav>
              <div className="mock-site-hero">
                <span className="mock-kicker">RESEARCH ARCHIVE / MEMBER ACCESS</span>
                <h3>Ideas belong<br />in safe hands.</h3>
                <p>This is a fictional local website. Every record and account in this view is synthetic.</p>
                <div className="mock-profile"><span className="mock-avatar">N</span><span><b>Training workspace</b><small>Protected exercise environment</small></span><i className="verified-chip">RANGE ONLY</i></div>
              </div>
              <div className="mock-site-content">
                <div className="mock-section-title"><span>ARCHIVE SEARCH</span><span>FIXTURE 01 / 03</span></div>
                <form className="mock-search" onSubmit={runMockSearch}>
                  <label htmlFor="mock-search-input">Search this synthetic collection</label>
                  <div><input id="mock-search-input" type="search" maxLength={80} value={webQuery} onChange={(event) => setWebQuery(event.target.value)} /><button type="submit">SEARCH</button></div>
                </form>
                <div className={`mock-response ${sandbox.webSearch?.outputRisk || sandbox.webSearch?.queryRisk ? 'response-warning' : ''}`} aria-live="polite">
                  <span className="response-led" />
                  <span>{sandbox.webSearch ? `Search: “${sandbox.webSearch.query}” · ${sandbox.webSearch.outputRisk || sandbox.webSearch.queryRisk ? 'review the input-handling alert below' : `${sandbox.webSearch.matches.length} synthetic result${sandbox.webSearch.matches.length === 1 ? '' : 's'}`}` : 'Search the fictional archive to begin the exercise.'}</span>
                </div>
                {(sandbox.webSearch ? sandbox.webSearch.matches : ['Field notes · synthetic record', 'Archive index · synthetic record']).map((record, index) => (
                  <div className="mock-records" key={`${record}-${index}`}><span>{String(index + 1).padStart(2, '0')}</span><b>{record.split(' · ')[0]}</b><small>SYNTHETIC RECORD</small><span className="record-lock">LOCAL</span></div>
                ))}
                {sandbox.webSearch?.matches.length === 0 && <p className="empty-search">No synthetic records match. Try “archive”.</p>}
              </div>
            </div>
            <div className="mock-browser-footer"><span>🔒 SIMULATED PAGE · .INVALID RESERVED DOMAIN</span><span>NO NETWORK REQUESTS</span></div>
          </section>

          <aside className="lab-side">
            <section className="lab-card inspector-card">
              <div className="lab-card-head"><span className="mini-icon">DOM</span><div><h3>Mock element inspector</h3><p>Read the safe training page structure.</p></div></div>
              <button className="lab-button secondary" type="button" disabled={sandbox.domInspected} onClick={() => onAction('MOCK INSPECTOR', 'Read-only page structure inspected. The site is a static local fixture; no live DOM or remote site was accessed.', 'normal', { domInspected: true })}>{sandbox.domInspected ? 'INSPECTED ✓' : 'Inspect mock page'}</button>
              {sandbox.domInspected && <pre className="dom-tree"><code>{`<main id="training-portal">\n  <form aria-label="mock search">\n    <label>Sample collection</label>\n    <input value="[synthetic term]" />\n    <output>[encoded text]</output>\n  </form>\n</main>`}</code></pre>}
            </section>

            <section className="lab-card finding-card">
              <div className="lab-card-head"><span className="finding-icon xss">01</span><div><h3>Output handling</h3><p>Cross-site scripting concept · inert fixture</p></div></div>
              <div className="finding-state"><i className={sandbox.xssMitigated ? 'fixed' : sandbox.xssObserved ? 'flagged' : ''} />{sandbox.xssMitigated ? 'MITIGATED' : sandbox.xssObserved ? 'FLAGGED · MOCK ALERT' : 'SEEDED SCENARIO READY'}</div>
              <p className="finding-note">{game.team === 'red' ? 'Try an angle bracket in the search bar and inspect the simulated output alert.' : 'Apply output encoding, then rerun the same input to verify the control.'}</p>
              {game.team === 'blue' && <button className="lab-button blue-button" type="button" disabled={sandbox.xssMitigated} onClick={() => onAction('WEB DEFENSE', 'Output encoding is now enabled in the mock app. Re-run the same search to verify the marker remains inert.', 'normal', { xssMitigated: true, xssObserved: sandbox.xssObserved || Boolean(sandbox.webSearch?.outputRisk) })}>{sandbox.xssMitigated ? 'Output control applied ✓' : 'Apply output encoding'}</button>}
            </section>

            <section className="lab-card finding-card">
              <div className="lab-card-head"><span className="finding-icon sql">02</span><div><h3>Query construction</h3><p>SQL injection concept · canned result only</p></div></div>
              <div className="finding-state"><i className={sandbox.sqlMitigated ? 'fixed' : sandbox.sqlObserved ? 'flagged' : ''} />{sandbox.sqlMitigated ? 'MITIGATED' : sandbox.sqlObserved ? 'FLAGGED · MOCK ALERT' : 'SEEDED SCENARIO READY'}</div>
              <p className="finding-note">{game.team === 'red' ? 'Try a quote character in the search bar and compare the fixture’s result scope. Nothing is executed.' : 'Apply parameterized handling, then rerun the same input to verify scoped results.'}</p>
              {game.team === 'blue' && <button className="lab-button blue-button" type="button" disabled={sandbox.sqlMitigated} onClick={() => onAction('DATA DEFENSE', 'The mock app now uses parameterized query handling. Re-run the same search to verify only matching synthetic records appear.', 'normal', { sqlMitigated: true, sqlObserved: sandbox.sqlObserved || Boolean(sandbox.webSearch?.queryRisk) })}>{sandbox.sqlMitigated ? 'Query control applied ✓' : 'Use parameterized query'}</button>}
            </section>
          </aside>
        </div>
      )}

      {tab === 'intel' && (
        <div className="intel-grid">
          <section className="panel intel-map">
            <div className="section-head"><span className="panel-title">Synthetic footprint</span><span className="panel-code">NO PUBLIC LOOKUPS</span></div>
            <div className="intel-orbit"><div className="intel-ring ring-one" /><div className="intel-ring ring-two" /><span className="intel-center">N</span>
              <span className="intel-node intel-n1">DOMAIN</span><span className="intel-node intel-n2">NOTICE</span><span className="intel-node intel-n3">ALIAS</span><span className="intel-node intel-n4">SCOPE</span>
            </div>
            <p className="intel-disclaimer">All clues below were authored for this simulation. The board does not search the internet, contact people, or resolve real domains.</p>
          </section>
          <section className="panel intel-board">
            <div className="section-head"><span className="panel-title">Clue ledger</span><span className="feed-count">{sandbox.clues.length} / {OSINT_CLUES.length} FOUND</span></div>
            <div className="clue-list">
              {OSINT_CLUES.map((clue, index) => {
                const found = sandbox.clues.includes(clue.id)
                return (
                  <article className={`clue-card ${found ? 'found' : ''}`} key={clue.id}>
                    <span className="clue-index">{found ? '✓' : `0${index + 1}`}</span>
                    <div><h3>{found ? clue.title : 'Unresolved exercise clue'}</h3><p>{found ? clue.detail : 'A synthetic record is available for analyst review.'}</p></div>
                    <button className="lab-button secondary" type="button" disabled={found} onClick={() => onAction('OSINT SIM', `${clue.title} clue reviewed. Data is fictional and local to the exercise.`, 'normal', { clues: [...sandbox.clues, clue.id] })}>{found ? 'LOGGED' : 'REVIEW'}</button>
                  </article>
                )
              })}
            </div>
            <div className="intel-bottom"><span>THREAT INTELLIGENCE PRACTICE</span>
              {game.team === 'blue' && <button className="lab-button blue-button" type="button" disabled={sandbox.intelCorrelated || sandbox.clues.length < 2} onClick={() => onAction('INTEL DESK', 'Two synthetic clues correlated with the exercise alert. No external intelligence source was queried.', 'normal', { intelCorrelated: true })}>{sandbox.intelCorrelated ? 'CLUES CORRELATED ✓' : 'Correlate reviewed clues'}</button>}
              {game.team === 'red' && <span>Use the brief to remain inside the authorized scope.</span>}
            </div>
          </section>
        </div>
      )}

      {tab === 'terminal' && (
        <section className="terminal-shell">
          <div className="terminal-top">
            <div><span className="terminal-lights"><i /><i /><i /></span><strong>RANGE CONSOLE / SIMULATED</strong></div>
            <div className="shell-switch" aria-label="Choose simulated terminal theme">
              {[['kali', 'KALI'], ['cmd', 'CMD'], ['batch', 'BATCH'], ['powershell', 'POWERSHELL']].map(([id, label]) => <button key={id} type="button" className={shell === id ? 'chosen' : ''} aria-pressed={shell === id} onClick={() => setShell(id)}>{label}</button>)}
            </div>
          </div>
          <div className={`terminal-screen shell-${shell === 'batch' ? 'cmd' : shell}`}>
            <div className="terminal-banner"><span>╭─ NIGHTJAR TRAINING RANGE ─╮</span><span>HOST: LOCAL MOCK · SESSION: N-07</span></div>
            <p className="terminal-warning">This is a virtual case filesystem. It never launches shells or scripts and cannot read host files or access a real network.</p>
            <div className="terminal-output" aria-live="polite">
              {sandbox.terminalHistory.map((entry, index) => <div className="terminal-entry" key={`${entry.command}-${index}`}><code><b>{prompt}</b> {entry.command}</code><span>{entry.output}</span></div>)}
              {sandbox.terminalHistory.length === 0 && <div className="terminal-entry welcome"><code>{prompt} help</code><span>Inspect the mock case with help, ls, cat, grep, pwd, whoami, map, and history.</span></div>}
            </div>
            <form className="terminal-input-row" onSubmit={runTerminal}>
              <label htmlFor="terminal-command">{prompt}</label>
              <input id="terminal-command" value={command} onChange={(event) => setCommand(event.target.value)} maxLength={80} autoComplete="off" spellCheck="false" placeholder="type help" aria-label="Enter an allowlisted mock command" />
              <button type="submit">RUN MOCK</button>
            </form>
          </div>
          <div className="terminal-allowlist"><strong>TRY IN THE MOCK CASE</strong>{['ls', 'cat auth.log', 'grep new_device auth.log', 'cat web.log', 'history'].map((example) => <button type="button" key={example} onClick={() => setCommand(example)}>{example}</button>)}</div>
        </section>
      )}

      {tab === 'inbox' && (
        <div className="inbox-grid">
          <section className="panel inbox-panel">
            <div className="mailbox-head"><div><div className="eyebrow">TRAINING MAILBOX · NO DELIVERY</div><h3>One message needs review</h3></div><span className="mail-counter">01 / 01</span></div>
            <div className="mail-row"><span className="mail-avatar">ND</span><div><strong>Northstar Document Desk</strong><small>documents@northstar.training.invalid</small></div><time>09:14 AM</time></div>
            <div className="mail-subject"><span>SUBJECT</span><strong>Action required: review the updated archive document</strong></div>
            <div className="mail-body">
              <p>Hello team,</p><p>The exercise archive was updated. Please confirm the document through the training portal before the briefing window closes.</p><div className="fake-link">Open the exercise portal <span>↗</span></div><p className="mail-signoff">Northstar Document Desk<br />Automated exercise fixture</p>
            </div>
            <div className="mail-flags"><span>SIMULATED SOCIAL ENGINEERING</span><span>NO MESSAGE WAS SENT</span></div>
            <div className="mail-actions">
              <button className="lab-button secondary" type="button" disabled={sandbox.inboxReviewed} onClick={() => onAction('MAIL TRIAGE', 'Message reviewed: urgency and unexpected portal direction require verification through a known channel. The sender and link are fictional.', 'warning', { inboxReviewed: true })}>{sandbox.inboxReviewed ? 'CLUES REVIEWED ✓' : 'Inspect message clues'}</button>
              <button className="lab-button blue-button" type="button" disabled={game.team !== 'blue' || sandbox.phishingReported} onClick={() => onAction('SOC MAILBOX', 'Training message reported to the mock SOC. No person was contacted and no link was opened.', 'normal', { phishingReported: true, inboxReviewed: true })}>{game.team === 'blue' ? 'Report to mock SOC' : 'Switch to Blue to report'}</button>
            </div>
          </section>
          <aside className="panel artifact-panel">
            <div className="section-head"><span className="panel-title">Inert artifact triage</span><span className="panel-code">NO PAYLOADS</span></div>
            <div className="artifact-card"><span className="file-icon pdf">PDF</span><div><strong>archive-brief.pdf</strong><small>SIMULATED METADATA · 48 KB</small></div><span className={sandbox.artifactReviewed ? 'artifact-status checked' : 'artifact-status'}>{sandbox.artifactReviewed ? 'REVIEWED' : 'PENDING'}</span></div>
            <div className="artifact-card"><span className="file-icon img">IMG</span><div><strong>northstar-mark.png</strong><small>SIMULATED METADATA · 12 KB</small></div><span className="artifact-status">INERT</span></div>
            <p className="artifact-note">These are fictional file descriptions only. The lab cannot generate, embed, download, or execute malware in documents, PDFs, or images.</p>
            <button className={game.team === 'blue' ? 'lab-button blue-button' : 'lab-button secondary'} type="button" disabled={sandbox.artifactReviewed} onClick={() => onAction('ARTIFACT DESK', 'Inert metadata inspected. No file was opened, created, or executed.', 'normal', { artifactReviewed: true })}>Review inert metadata</button>
            {game.team === 'blue' && <button className="lab-button red-button" type="button" disabled={!sandbox.artifactReviewed || sandbox.artifactQuarantined} onClick={() => onAction('QUARANTINE SIM', 'Synthetic artifact quarantined in the mock case. No actual file was moved.', 'warning', { artifactQuarantined: true })}>{sandbox.artifactQuarantined ? 'FIXTURE QUARANTINED ✓' : 'Quarantine fixture'}</button>}
          </aside>
        </div>
      )}

      {tab === 'incident' && (
        <div className="incident-grid">
          <section className="panel incident-summary">
            <div className="section-head"><span className="panel-title">Response status</span><span className="panel-code">{game.team === 'blue' ? 'BLUE CONSOLE' : 'READ-ONLY VIEW'}</span></div>
            <div className="incident-banner"><span className="incident-pulse" /><div><strong>{sandbox.endpointIsolated ? 'SIMULATED ENDPOINT ISOLATED' : 'JOINT EXERCISE IN PROGRESS'}</strong><small>All affected assets are fictional range fixtures.</small></div></div>
            <div className="response-status-grid">
              <Metric label="TEST SESSION" value={sandbox.endpointIsolated ? 'CONTAINED' : 'ACTIVE MOCK'} />
              <Metric label="EVIDENCE" value={sandbox.evidencePreserved ? 'SEALED' : 'PENDING'} />
              <Metric label="ARTIFACT" value={sandbox.artifactQuarantined ? 'QUARANTINED' : 'INERT FIXTURE'} />
            </div>
            <div className="response-controls">
              <h3>Playbook controls</h3>
              <button className="lab-button blue-button" type="button" disabled={game.team !== 'blue' || sandbox.endpointIsolated} onClick={() => onAction('IR CONTAINMENT', 'Mock endpoint WS-17 isolated under the exercise playbook. No device or remote session was touched.', 'alert', { endpointIsolated: true })}>{game.team === 'blue' ? 'Isolate synthetic endpoint' : 'Switch to Blue to contain'}</button>
              <button className="lab-button secondary" type="button" disabled={game.team !== 'blue' || sandbox.evidencePreserved} onClick={() => onAction('FORENSICS', 'Synthetic event timeline preserved in the training case before any further changes.', 'normal', { evidencePreserved: true })}>{sandbox.evidencePreserved ? 'Evidence timeline sealed ✓' : 'Preserve exercise timeline'}</button>
              <p>These controls only update the fictional incident state. There is no remote access, command execution, or connection to a device.</p>
            </div>
          </section>
          <section className="panel incident-timeline">
            <div className="section-head"><span className="panel-title">Shared event timeline</span><span className="feed-count">{game.logs.length} EVENTS</span></div>
            <ol className="feed-list incident-feed">
              {[...game.logs].reverse().map((item, index) => <li className={`feed-entry ${item.type || 'normal'}`} key={`${item.time}-${item.source}-${index}`}><time>{item.time}</time><span className="feed-source">{item.source}</span>{item.text}</li>)}
            </ol>
          </section>
        </div>
      )}
    </main>
  )
}

function PanelHeading({ title, code }) {
  return <div className="section-head"><span className="panel-title">{title}</span><span className="panel-code">{code}</span></div>
}

function Metric({ label, value }) {
  return <div className="metric"><span>{label}</span><strong>{value}</strong></div>
}

export default App
