<div align="center">

# 🛡️ CYBER THREAT ANALYZER

### AI-Powered Expert System for Real-Time Cybersecurity Threat Detection & Intelligence

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<br/>

<p align="center">
  <em>An intelligent rule-based inference system that analyzes cybersecurity telemetry data<br/>to detect threats, assess severity levels, and provide actionable recommendations.</em>
</p>

<br/>

[Overview](#-overview) •
[Features](#-key-features) •
[Architecture](#%EF%B8%8F-system-architecture) •
[Tech Stack](#%EF%B8%8F-tech-stack) •
[Getting Started](#-getting-started) •
[License](#-license)

---

</div>

<br/>

## 🔍 Overview

**Cyber Threat Analyzer** is a comprehensive, AI-enhanced expert system designed for real-time cybersecurity threat detection and intelligence. It combines a **rule-based inference engine** with **AI-powered security tools** to provide security professionals and analysts with an all-in-one threat monitoring and analysis platform.

The system evaluates network telemetry data against customizable security rules, calculates threat confidence scores, categorizes threats by severity, and delivers actionable mitigation recommendations — all within a modern, responsive web interface.

<br/>

---

<br/>

## ✨ Key Features

<table>
  <tr>
    <td colspan="2" align="center"><strong>🔧 Core Expert System</strong></td>
  </tr>
  <tr>
    <td width="250"><strong>📋 Rule Management</strong></td>
    <td>Create, edit, delete, enable/disable custom security detection rules with multi-condition logic</td>
  </tr>
  <tr>
    <td><strong>🔨 Condition Builder</strong></td>
    <td>Dynamic condition creation with 7 telemetry fact types and 6 comparison operators</td>
  </tr>
  <tr>
    <td><strong>📡 Telemetry Input</strong></td>
    <td>Real-time input of security metrics — failed logins, network traffic, port scans, system anomalies</td>
  </tr>
  <tr>
    <td><strong>📊 Threat Analysis</strong></td>
    <td>Automated rule evaluation with confidence scoring, severity assessment, and actionable recommendations</td>
  </tr>
  <tr>
    <td><strong>💾 Data Persistence</strong></td>
    <td>LocalStorage-based auto-save with session continuity and 7 pre-configured default rules</td>
  </tr>
  <tr>
    <td colspan="2" align="center"><strong>🤖 AI-Powered Tools</strong></td>
  </tr>
  <tr>
    <td><strong>🧠 AI Security Advisor</strong></td>
    <td>Interactive AI chatbot trained on cybersecurity knowledge for real-time threat consultation</td>
  </tr>
  <tr>
    <td><strong>🔎 Threat Intelligence</strong></td>
    <td>CVE lookup, vulnerability research, and attack pattern analysis with AI-powered web search</td>
  </tr>
  <tr>
    <td><strong>📰 Security News Feed</strong></td>
    <td>Live cybersecurity news aggregation with breach notifications, vulnerability alerts, and industry updates</td>
  </tr>
</table>

<br/>

---

<br/>

## 🏗️ System Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                      PRESENTATION LAYER                       │
│                                                               │
│   ┌───────────┐  ┌──────────┐  ┌───────────┐  ┌──────────┐  │
│   │ Dashboard  │  │  Rules   │  │ Telemetry │  │ Results  │  │
│   │   Page     │  │  Page    │  │   Page    │  │  Page    │  │
│   └───────────┘  └──────────┘  └───────────┘  └──────────┘  │
│                                                               │
│   ┌───────────┐  ┌──────────┐  ┌───────────────────────────┐ │
│   │ AI Advisor│  │  Threat  │  │    Security News Feed     │ │
│   │  (Chat)   │  │  Search  │  │     (Live Updates)        │ │
│   └───────────┘  └──────────┘  └───────────────────────────┘ │
├──────────────────────────────────────────────────────────────┤
│                       COMPONENT LAYER                         │
│                                                               │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│   │  RuleCard     │  │  ResultCard  │  │ ConditionBuilder │   │
│   │  SeverityBadge│  │  Dropzone    │  │  shadcn/ui       │   │
│   └──────────────┘  └──────────────┘  └──────────────────┘   │
├──────────────────────────────────────────────────────────────┤
│                        LOGIC LAYER                            │
│                                                               │
│   ┌──────────────────────────────────────────────────────┐    │
│   │           INFERENCE ENGINE  (TypeScript)              │    │
│   │                                                       │    │
│   │   • evaluateCondition()   →  Condition matching       │    │
│   │   • evaluateRule()        →  Rule-level evaluation    │    │
│   │   • runInference()        →  Full telemetry scan      │    │
│   │   • calculateThreatSummary() → Severity rollup        │    │
│   └──────────────────────────────────────────────────────┘    │
│                                                               │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│   │  useRules()   │  │  useToast()  │  │   API Service    │   │
│   │  useDebounce()│  │  useMobile() │  │  (AI Queries)    │   │
│   └──────────────┘  └──────────────┘  └──────────────────┘   │
├──────────────────────────────────────────────────────────────┤
│                         DATA LAYER                            │
│                                                               │
│   ┌────────────────────────┐  ┌───────────────────────────┐   │
│   │  Browser localStorage  │  │  External API Services    │   │
│   │  (Rules & Telemetry)   │  │  (AI, News, CVE Data)     │   │
│   └────────────────────────┘  └───────────────────────────┘   │
└──────────────────────────────────────────────────────────────┘
```

<br/>

---

<br/>

## 🛠️ Tech Stack

<table>
  <thead>
    <tr>
      <th align="left">Layer</th>
      <th align="left">Technology</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Frontend Framework</strong></td><td>React 18 with TypeScript</td></tr>
    <tr><td><strong>Build Tool</strong></td><td>Vite 5</td></tr>
    <tr><td><strong>Styling</strong></td><td>Tailwind CSS 3 with custom theme</td></tr>
    <tr><td><strong>UI Components</strong></td><td>shadcn/ui (Radix UI primitives)</td></tr>
    <tr><td><strong>Routing</strong></td><td>React Router v7</td></tr>
    <tr><td><strong>State Management</strong></td><td>React Hooks + Context API</td></tr>
    <tr><td><strong>Charts</strong></td><td>Recharts</td></tr>
    <tr><td><strong>Form Handling</strong></td><td>React Hook Form + Zod validation</td></tr>
    <tr><td><strong>Data Storage</strong></td><td>Browser LocalStorage</td></tr>
    <tr><td><strong>Icons</strong></td><td>Lucide React</td></tr>
    <tr><td><strong>Notifications</strong></td><td>Sonner Toast</td></tr>
    <tr><td><strong>Backend</strong></td><td>Supabase (optional)</td></tr>
  </tbody>
</table>

<br/>

---

<br/>

## ⚙️ Inference Engine

The core of the system is a **forward-chaining rule-based inference engine** that evaluates security telemetry against user-defined rules.

<br/>

### 📡 Telemetry Fact Types

| Fact Key | Type | Description |
|:---------|:----:|:------------|
| `failedLogins` | `number` | Count of failed authentication attempts |
| `distinctIPs` | `number` | Number of unique source IP addresses |
| `portScans` | `number` | Detected port scanning events |
| `c2Connections` | `number` | Command & Control server connections |
| `trafficSpike` | `number` | Traffic volume increase percentage |
| `processAnomaly` | `boolean` | Suspicious process behavior detected |
| `highCPU` | `boolean` | Abnormal CPU utilization flag |

<br/>

### 🔣 Supported Operators

<div align="center">

`>=` &nbsp;&nbsp; `<=` &nbsp;&nbsp; `>` &nbsp;&nbsp; `<` &nbsp;&nbsp; `==` &nbsp;&nbsp; `!=`

</div>

<br/>

### 📈 Confidence Scoring

| Confidence | Classification | Action |
|:----------:|:---------------|:-------|
| **100%** | Definite Threat | Immediate response required |
| **75 – 99%** | Likely Threat | Investigate urgently |
| **50 – 74%** | Possible Threat | Investigate soon |
| **1 – 49%** | Monitoring | Continue observation |
| **0%** | No Threat | No action needed |

<br/>

### 🚨 Severity Levels

| Level | Color | Priority |
|:------|:-----:|:---------|
| 🔴 **Critical** | `#FF4444` | Highest — Immediate action required |
| 🟠 **High** | `#FF9800` | Urgent investigation needed |
| 🟡 **Medium** | `#FFC107` | Scheduled investigation |
| 🟢 **Low** | `#4CAF50` | Routine monitoring |

<br/>

---

<br/>

## 🚀 Getting Started

### Prerequisites

> **Node.js** ≥ 20.x &nbsp;&nbsp;|&nbsp;&nbsp; **npm** ≥ 10.x &nbsp;&nbsp;or&nbsp;&nbsp; **pnpm** (recommended)

<br/>

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/akash02062005/CYBER-THREAT-ANALYZER.git
cd CYBER-THREAT-ANALYZER

# 2. Install dependencies
pnpm install
# or
npm install

# 3. Create environment file (optional)
cp .env.example .env

# 4. Start the development server
npx vite --host 127.0.0.1

# 5. Open in browser
# Navigate to http://127.0.0.1:5173
```

<br/>

### Environment Variables

| Variable | Description | Required |
|:---------|:------------|:--------:|
| `VITE_APP_ID` | Application identifier | Optional |

<br/>

---

<br/>

## 📁 Project Structure

```
CYBER-THREAT-ANALYZER/
│
├── public/                          # Static assets
│   └── favicon.png
│
├── src/
│   ├── components/
│   │   ├── common/                  # Shared components (Header, Footer)
│   │   ├── threat/                  # Threat-specific components
│   │   │   ├── ConditionBuilder.tsx  #   ↳ Dynamic rule condition builder
│   │   │   ├── ResultCard.tsx       #   ↳ Threat result display card
│   │   │   ├── RuleCard.tsx         #   ↳ Security rule card component
│   │   │   └── SeverityBadge.tsx    #   ↳ Severity level indicator
│   │   └── ui/                      # shadcn/ui base components
│   │
│   ├── hooks/
│   │   ├── use-debounce.ts          # Input debouncing
│   │   ├── use-mobile.ts            # Responsive breakpoint detection
│   │   ├── use-rules.ts             # Rules state management
│   │   └── use-toast.tsx            # Toast notifications
│   │
│   ├── lib/
│   │   ├── inference-engine.ts      # ⭐ Core threat inference engine
│   │   └── utils.ts                 # Utility helpers
│   │
│   ├── pages/
│   │   ├── Dashboard.tsx            # Main landing dashboard
│   │   ├── RulesPage.tsx            # Rule management interface
│   │   ├── TelemetryPage.tsx        # Telemetry data input
│   │   ├── ResultsPage.tsx          # Threat analysis results
│   │   ├── SecurityAdvisorPage.tsx  # AI chatbot advisor
│   │   ├── ThreatSearchPage.tsx     # CVE & threat search
│   │   └── SecurityNewsPage.tsx     # Live security news feed
│   │
│   ├── services/
│   │   └── api-service.ts           # API integration layer
│   │
│   ├── types/
│   │   └── threat.ts                # TypeScript type definitions
│   │
│   ├── App.tsx                      # Root application component
│   ├── routes.tsx                   # Route configuration
│   ├── main.tsx                     # Application entry point
│   └── index.css                    # Global styles
│
├── .gitignore
├── biome.json                       # Biome linter config
├── components.json                  # shadcn/ui config
├── index.html                       # HTML entry point
├── package.json
├── postcss.config.js
├── tailwind.config.js               # Tailwind CSS config
├── tsconfig.json                    # TypeScript config
└── vite.config.ts                   # Vite build config
```

<br/>

---

<br/>

## 🔐 Default Security Rules

The system ships with **7 pre-configured detection rules**:

| # | Rule Name | Severity | Detection Logic |
|:-:|:----------|:--------:|:----------------|
| 1 | **Brute Force Attack Detection** | 🟠 High | `failedLogins >= 10` |
| 2 | **Distributed Attack Pattern** | 🔴 Critical | `distinctIPs >= 50` AND `failedLogins >= 5` |
| 3 | **Port Scanning Activity** | 🟡 Medium | `portScans >= 20` |
| 4 | **Command & Control Communication** | 🔴 Critical | `c2Connections > 0` |
| 5 | **Abnormal Traffic Spike** | 🟡 Medium | `trafficSpike >= 200` |
| 6 | **System Anomaly Detection** | 🟠 High | `processAnomaly == true` AND `highCPU == true` |
| 7 | **Low-Level Threat Indicator** | 🟢 Low | `failedLogins >= 3` AND `failedLogins < 10` |

<br/>

---

<br/>

## 🔒 Security & Privacy

<table>
  <tr>
    <td>🖥️</td>
    <td><strong>Client-Side Processing</strong></td>
    <td>All telemetry data is processed entirely within the browser</td>
  </tr>
  <tr>
    <td>🚫</td>
    <td><strong>No External Storage</strong></td>
    <td>Security data never leaves the user's machine</td>
  </tr>
  <tr>
    <td>💾</td>
    <td><strong>LocalStorage Only</strong></td>
    <td>Rules and telemetry persist in browser localStorage</td>
  </tr>
  <tr>
    <td>✅</td>
    <td><strong>Input Validation</strong></td>
    <td>All user inputs validated with Zod schemas</td>
  </tr>
  <tr>
    <td>🛡️</td>
    <td><strong>XSS Protection</strong></td>
    <td>Built-in React sanitization prevents injection attacks</td>
  </tr>
</table>

<br/>

---

<br/>

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

<br/>

---

<div align="center">

<br/>

**Built with ❤️ for Cybersecurity**

<br/>

[⬆ Back to Top](#%EF%B8%8F-cyber-threat-analyzer)

</div>
