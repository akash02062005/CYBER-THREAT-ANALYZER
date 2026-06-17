<![CDATA[<div align="center">

# 🛡️ CYBER THREAT ANALYZER

### AI-Powered Expert System for Real-Time Cybersecurity Threat Detection & Intelligence

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<p align="center">
  <strong>An intelligent rule-based inference system that analyzes cybersecurity telemetry data to detect threats, assess severity levels, and provide actionable recommendations for security operations.</strong>
</p>

---

</div>

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [System Architecture](#-system-architecture)
- [Tech Stack](#-tech-stack)
- [Inference Engine](#-inference-engine)
- [Screenshots](#-screenshots)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Default Security Rules](#-default-security-rules)
- [Security & Privacy](#-security--privacy)
- [License](#-license)

---

## 🔍 Overview

**Cyber Threat Analyzer** is a comprehensive, AI-enhanced expert system designed for real-time cybersecurity threat detection and intelligence. It combines a **rule-based inference engine** with **AI-powered security tools** to provide security professionals and analysts with an all-in-one threat monitoring and analysis platform.

The system evaluates network telemetry data against customizable security rules, calculates threat confidence scores, categorizes threats by severity, and delivers actionable mitigation recommendations — all within a modern, responsive web interface.

---

## ✨ Key Features

### 🔧 Core Expert System
| Feature | Description |
|---------|-------------|
| **Rule Management** | Create, edit, delete, enable/disable custom security detection rules with multi-condition logic |
| **Condition Builder** | Dynamic condition creation with 7 telemetry fact types and 6 comparison operators |
| **Telemetry Input** | Real-time input of security metrics including failed logins, network traffic, port scans, and system anomalies |
| **Threat Analysis** | Automated rule evaluation with confidence scoring, severity assessment, and actionable recommendations |
| **Data Persistence** | LocalStorage-based auto-save with session continuity and 7 pre-configured default rules |

### 🤖 AI-Powered Tools
| Feature | Description |
|---------|-------------|
| **AI Security Advisor** | Interactive AI chatbot trained on cybersecurity knowledge for real-time threat consultation |
| **Threat Intelligence Search** | CVE lookup, vulnerability research, and attack pattern analysis with AI-powered web search |
| **Security News Feed** | Live cybersecurity news aggregation with breach notifications, vulnerability alerts, and industry updates |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                    │
│  ┌──────────┐ ┌───────────┐ ┌──────────┐ ┌───────────┐ │
│  │Dashboard │ │   Rules   │ │Telemetry │ │  Results  │ │
│  │   Page   │ │   Page    │ │   Page   │ │   Page    │ │
│  └──────────┘ └───────────┘ └──────────┘ └───────────┘ │
│  ┌──────────┐ ┌───────────┐ ┌──────────────────────┐   │
│  │AI Advisor│ │  Threat   │ │   Security News      │   │
│  │  (Chat)  │ │  Search   │ │   (Live Feed)        │   │
│  └──────────┘ └───────────┘ └──────────────────────┘   │
├─────────────────────────────────────────────────────────┤
│                    COMPONENT LAYER                       │
│  ┌──────────────┐ ┌──────────────┐ ┌────────────────┐  │
│  │ RuleCard     │ │ ResultCard   │ │ConditionBuilder│  │
│  │ SeverityBadge│ │ Dropzone     │ │ shadcn/ui      │  │
│  └──────────────┘ └──────────────┘ └────────────────┘  │
├─────────────────────────────────────────────────────────┤
│                    LOGIC LAYER                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │            INFERENCE ENGINE (TypeScript)          │   │
│  │  • evaluateCondition()  → Condition matching     │   │
│  │  • evaluateRule()       → Rule-level evaluation  │   │
│  │  • runInference()       → Full telemetry scan    │   │
│  │  • calculateThreatSummary() → Severity rollup    │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌──────────────┐ ┌──────────────┐ ┌────────────────┐  │
│  │ useRules()   │ │ useToast()   │ │ API Service    │  │
│  │ useDebounce()│ │ useMobile()  │ │ (AI Queries)   │  │
│  └──────────────┘ └──────────────┘ └────────────────┘  │
├─────────────────────────────────────────────────────────┤
│                    DATA LAYER                            │
│  ┌──────────────────────┐  ┌─────────────────────────┐  │
│  │  Browser localStorage│  │  External API Services  │  │
│  │  (Rules & Telemetry) │  │  (AI, News, CVE Data)   │  │
│  └──────────────────────┘  └─────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend Framework** | React 18 with TypeScript |
| **Build Tool** | Vite 5 |
| **Styling** | Tailwind CSS 3 with custom theme |
| **UI Components** | shadcn/ui (Radix UI primitives) |
| **Routing** | React Router v7 |
| **State Management** | React Hooks + Context API |
| **Charts & Visualization** | Recharts |
| **Form Handling** | React Hook Form + Zod validation |
| **Data Storage** | Browser LocalStorage |
| **Icons** | Lucide React |
| **Notifications** | Sonner Toast |
| **Backend Integration** | Supabase (optional) |

---

## ⚙️ Inference Engine

The core of the system is a **forward-chaining rule-based inference engine** that evaluates security telemetry against user-defined rules.

### Telemetry Fact Types

| Fact Key | Type | Description |
|----------|------|-------------|
| `failedLogins` | `number` | Count of failed authentication attempts |
| `distinctIPs` | `number` | Number of unique source IP addresses |
| `portScans` | `number` | Detected port scanning events |
| `c2Connections` | `number` | Command & Control server connections |
| `trafficSpike` | `number` | Traffic volume increase percentage |
| `processAnomaly` | `boolean` | Suspicious process behavior detected |
| `highCPU` | `boolean` | Abnormal CPU utilization flag |

### Supported Operators

`>=` `<=` `>` `<` `==` `!=`

### Confidence Scoring

| Confidence | Classification | Action |
|------------|---------------|--------|
| **100%** | Definite Threat | Immediate response required |
| **75–99%** | Likely Threat | Investigate urgently |
| **50–74%** | Possible Threat | Investigate soon |
| **1–49%** | Monitoring | Continue observation |
| **0%** | No Threat | No action needed |

### Severity Levels

| Level | Color | Priority |
|-------|-------|----------|
| 🔴 **Critical** | `#FF4444` | Highest — Immediate action |
| 🟠 **High** | `#FF9800` | Urgent investigation |
| 🟡 **Medium** | `#FFC107` | Scheduled investigation |
| 🟢 **Low** | `#4CAF50` | Routine monitoring |

---

## 📸 Screenshots

### Dashboard
> Modern landing page with hero section, feature cards with cybersecurity imagery, and a step-by-step workflow guide.

### Rule Management
> Create and manage security detection rules with multi-condition logic, severity levels, and enable/disable toggles.

### Telemetry Input
> Input real-time security metrics with numeric fields, boolean toggles, and quick test scenarios.

### Threat Analysis Results
> Comprehensive results with confidence scores, severity-based color coding, and actionable recommendations.

### AI Security Advisor
> Interactive chat interface for real-time cybersecurity consultation with an AI expert.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20.x
- **npm** ≥ 10.x or **pnpm** (recommended)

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

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_APP_ID` | Application identifier | Optional |

---

## 📁 Project Structure

```
CYBER-THREAT-ANALYZER/
├── public/                     # Static assets
│   └── favicon.png
├── src/
│   ├── components/
│   │   ├── common/             # Shared/common components
│   │   ├── threat/             # Threat-specific components
│   │   │   ├── ConditionBuilder.tsx   # Dynamic rule condition builder
│   │   │   ├── ResultCard.tsx         # Threat result display card
│   │   │   ├── RuleCard.tsx           # Security rule card component
│   │   │   └── SeverityBadge.tsx      # Severity level indicator
│   │   └── ui/                 # shadcn/ui base components
│   ├── hooks/
│   │   ├── use-debounce.ts     # Input debouncing hook
│   │   ├── use-mobile.ts       # Mobile responsive detection
│   │   ├── use-rules.ts        # Rules state management hook
│   │   └── use-toast.tsx       # Toast notification hook
│   ├── lib/
│   │   ├── inference-engine.ts # Core threat inference engine
│   │   └── utils.ts            # Utility functions
│   ├── pages/
│   │   ├── Dashboard.tsx       # Main landing dashboard
│   │   ├── RulesPage.tsx       # Rule management interface
│   │   ├── TelemetryPage.tsx   # Telemetry data input
│   │   ├── ResultsPage.tsx     # Threat analysis results
│   │   ├── SecurityAdvisorPage.tsx  # AI chatbot advisor
│   │   ├── ThreatSearchPage.tsx     # CVE/threat search
│   │   └── SecurityNewsPage.tsx     # Live security news feed
│   ├── services/
│   │   └── api-service.ts      # API integration layer
│   ├── types/
│   │   └── threat.ts           # TypeScript type definitions
│   ├── App.tsx                 # Root application component
│   ├── routes.tsx              # Route configuration
│   ├── main.tsx                # Application entry point
│   └── index.css               # Global styles
├── .gitignore
├── biome.json                  # Biome linter configuration
├── components.json             # shadcn/ui configuration
├── index.html                  # HTML entry point
├── package.json
├── postcss.config.js
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite build configuration
```

---

## 🔐 Default Security Rules

The system ships with **7 pre-configured detection rules**:

| # | Rule Name | Severity | Detection Logic |
|---|-----------|----------|-----------------|
| 1 | **Brute Force Attack Detection** | 🟠 High | `failedLogins >= 10` |
| 2 | **Distributed Attack Pattern** | 🔴 Critical | `distinctIPs >= 50` AND `failedLogins >= 5` |
| 3 | **Port Scanning Activity** | 🟡 Medium | `portScans >= 20` |
| 4 | **Command & Control Communication** | 🔴 Critical | `c2Connections > 0` |
| 5 | **Abnormal Traffic Spike** | 🟡 Medium | `trafficSpike >= 200` |
| 6 | **System Anomaly Detection** | 🟠 High | `processAnomaly == true` AND `highCPU == true` |
| 7 | **Low-Level Threat Indicator** | 🟢 Low | `failedLogins >= 3` AND `failedLogins < 10` |

---

## 🔒 Security & Privacy

- **Client-Side Processing** — All telemetry data is processed entirely within the browser
- **No External Data Storage** — Security data never leaves the user's machine
- **LocalStorage Only** — Rules and telemetry persist in browser localStorage
- **Input Validation** — All user inputs are validated with Zod schemas
- **XSS Protection** — Built-in React sanitization prevents injection attacks

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ for Cybersecurity**

[⬆ Back to Top](#️-cyber-threat-analyzer)

</div>
]]>
