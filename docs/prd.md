# Cyber Threat Analyzer Expert System Requirements Document

## 1. Application Overview

### 1.1 Application Name
Cyber Threat Analyzer Expert System

### 1.2 Application Description\nAn intelligent web-based expert system designed to analyze cybersecurity threats through rule-based inference. The system allows users to define security rules, input telemetry data, and receive real-time threat detection results with actionable recommendations.

### 1.3 Core Features
\n#### 1.3.1 Dashboard Home Page
- Clean landing view with system overview
- Quick explanation of system functionality
- Navigation menu to Rules, Telemetry, and Results sections
- Featured cybersecurity-themed hero images in card format showcasing system capabilities\n- Visual cards with icons and images representing key features

#### 1.3.2 Rule Management Page
- View all defined cybersecurity rules in card-style layout
- Each rule card includes relevant security icon or illustration
- Create new rules through structured form interface\n- Edit existing rules with condition builder
- Delete rules with confirmation dialog
- Reset to default rules option
- Display severity level for each rule (Low, Medium, High, Critical)
- Visual indicators with themed imagery for different threat types
\n#### 1.3.3 Condition Builder Interface
- Add multiple conditions per rule dynamically\n- Select facts from dropdown: failed logins, IP count, port scans, C2 connections, traffic spikes, anomalies
- Choose operators: >=, <=, ==, !=, >, <
- Enter numeric or boolean values
- Add or remove conditions with intuitive controls
- Define threat response and recommended actions

#### 1.3.4 Telemetry / Facts Input Page
- Input fields for:
  - Failed login attempts (number)
  - Distinct IP addresses (number)
  - Port scan count (number)
  - Outbound connections to C2 servers (number)
  - Traffic spike percentage (number)
  - Process anomaly detected (checkbox)
  - High CPU usage (checkbox)\n- Each input section displayed in card format with relevant cybersecurity imagery\n- Visual icons accompanying each metric for better recognition
- 'Run Inference' button to trigger analysis
- 'Clear All' button to reset inputs

#### 1.3.5 Threat Detection Results Page\n- List all detected threats with match indicators (MATCH / NO MATCH)
- Display severity levels with color coding
- Show confidence score percentage for each rule
- Present recommended actions clearly
- Expandable details showing which conditions passed or failed\n- Result cards featuring threat-specific illustrations and visual alerts

#### 1.3.6 Summary Section
- Total number of threats detected
- Highest severity threat highlighted
- Quick recommendations for next steps
- Summary cards with data visualization graphics and charts
\n#### 1.3.7 Interactive Features
- Expand/collapse rule details
- Real-time inference updates when facts change\n- Intuitive controls with dropdowns, checkboxes, and number inputs
- Validation alerts for unsafe or missing rule inputs
\n#### 1.3.8 Data Persistence
- Automatic local storage saving for user-created rules
- Rules persist after page refresh
- Option to reset all data

#### 1.3.9 API Integration
- IntegrateVirusTotal API for real-time IP reputation checks and malware detection
- Integrate AbuseIPDB API for IP address threat intelligence and abuse reports
- Integrate Shodan API for device and port exposure analysis
- Display API-fetched threat intelligence data in dedicated cards with visual indicators
- Show real-time threat scores and reputation ratings from external sources
- Enrich telemetry data with contextual information from threat intelligence feeds
- API response caching to optimize performance and reduce redundant calls
- Error handling with fallback display when API services are unavailable

## 2. Design Style
\n### 2.1 Color Scheme
- Primary: Deep navy blue (#0A1929) for main background
- Accent: Cyan blue (#00D9FF) for interactive elements and highlights\n- Alert colors: Red (#FF4444) for Critical, Orange (#FF9800) for High, Yellow (#FFC107) for Medium, Green (#4CAF50) for Low severity
- Text: White (#FFFFFF) for primary text, Light gray (#B0BEC5) for secondary text
\n### 2.2 Layout Structure
- Three-panel dashboard layout:
  - Left panel: Rules Management
  - Center panel: Telemetry Input
  - Right panel: Inference Results
- Responsive grid system adapting to laptop and tablet screens
- Card-based layout throughout with featured images

### 2.3 Visual Details
- Card-based design with subtle shadows (4px 12px rgba(0,0,0,0.3))
- Rounded corners (8px border-radius) for modern feel
- Smooth transitions using Framer Motion animations (0.3s ease)
- Icon integration for visual emphasis on data points
- Progress bars and badges for severity indicators\n- Cybersecurity-themed imagery including: shield icons, network diagrams, lock symbols, alert graphics, data flow visualizations
- Image cards with overlay text for feature highlights\n- Gradient overlays on images for better text readability
- Hover effects on image cards with scale and brightness transitions

### 2.4 Typography
- Clean sans-serif font family for readability
- Clear hierarchy with distinct heading sizes
- Monospace font for technical data display

### 2.5 Image Integration
- Hero section with cybersecurity-themed banner image\n- Feature cards with relevant icons and illustrations
- Threat type visual indicators with custom graphics
- Dashboard metrics displayed in visually appealing card format with background imagery
- All images optimized for web performance with appropriate compression