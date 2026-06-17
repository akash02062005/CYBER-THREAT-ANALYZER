# Cyber Threat Analyzer - User Guide

## 🚀 Getting Started

Welcome to the Cyber Threat Analyzer Expert System! This guide will help you understand and use all features of the application.

---

## 📱 Navigation

The application has 7 main sections accessible from the Dashboard:

1. **Dashboard** (`/`) - Home page with feature overview
2. **Rules Management** (`/rules`) - Create and manage detection rules
3. **Telemetry Input** (`/telemetry`) - Input security metrics
4. **Results Analysis** (`/results`) - View threat detection results
5. **AI Security Advisor** (`/advisor`) - Chat with AI security expert
6. **Threat Intelligence** (`/threat-search`) - Search CVEs and vulnerabilities
7. **Security News** (`/news`) - Latest cybersecurity news

---

## 🛡️ Core Features

### 1. Dashboard
**What it does**: Provides an overview of the system and quick access to all features.

**How to use**:
- Read the system overview
- Click any feature card to navigate
- Hover over cards for visual effects
- Review "How It Works" section

---

### 2. Rules Management

**What it does**: Create custom security rules to detect threats based on telemetry data.

**How to use**:

#### View Rules
- All rules displayed as cards
- Each card shows:
  - Rule name
  - Severity level (color-coded)
  - Conditions
  - Recommended actions

#### Create New Rule
1. Click "Create New Rule" button
2. Enter rule name (e.g., "Brute Force Detection")
3. Add conditions:
   - Click "Add Condition"
   - Select fact (e.g., "Failed Logins")
   - Choose operator (>=, <=, ==, etc.)
   - Enter value (e.g., 5)
4. Select severity level
5. Enter threat response message
6. Enter recommended actions
7. Click "Create Rule"

#### Edit Rule
1. Click "Edit" button on any rule card
2. Modify any field
3. Click "Save Changes"

#### Delete Rule
1. Click "Delete" button on rule card
2. Confirm deletion in dialog
3. Rule is permanently removed

#### Reset Rules
- Click "Reset to Default Rules" to restore original rules
- This removes all custom rules

---

### 3. Telemetry Input

**What it does**: Input security metrics for threat analysis.

**How to use**:

#### Enter Metrics
1. **Failed Login Attempts**: Number of failed logins (e.g., 10)
2. **Distinct IP Addresses**: Number of unique IPs (e.g., 5)
3. **Port Scan Count**: Number of port scans detected (e.g., 3)
4. **Outbound C2 Connections**: Connections to command & control servers (e.g., 2)
5. **Traffic Spike Percentage**: Percentage increase in traffic (e.g., 150)
6. **Process Anomaly Detected**: Check if anomaly detected
7. **High CPU Usage**: Check if CPU usage is high

#### Run Analysis
1. Enter all relevant metrics
2. Click "Run Inference" button
3. System evaluates all rules against your data
4. Navigate to Results page to see findings

#### Clear Data
- Click "Clear All" to reset all inputs
- Start fresh with new metrics

---

### 4. Results Analysis

**What it does**: Shows which security rules matched your telemetry data.

**How to use**:

#### View Results
- **Summary Section**:
  - Total threats detected
  - Highest severity threat
  - Quick recommendations

- **Threat List**:
  - Each threat shows:
    - MATCH or NO MATCH indicator
    - Severity level (color-coded)
    - Confidence score
    - Threat description
    - Recommended actions

#### Expand Details
- Click on any threat card
- View which conditions passed/failed
- See detailed analysis

#### Take Action
- Review recommended actions
- Implement security measures
- Document findings

---

### 5. AI Security Advisor ⭐

**What it does**: Interactive AI chatbot that answers cybersecurity questions.

**How to use**:

#### Ask Questions
1. Type your security question in the input field
2. Click "Send" or press Enter
3. Watch response appear in real-time
4. Continue conversation with follow-up questions

#### Quick Questions
Click any quick question button:
- "What is a brute force attack?"
- "How do I protect against ransomware?"
- "Explain SQL injection vulnerabilities"
- "What are best practices for password security?"

#### Sample Topics Covered
- **Brute Force Attacks**: Protection strategies and detection
- **Ransomware**: Prevention and response procedures
- **SQL Injection**: Secure coding practices
- **Password Security**: Best practices and MFA
- **General Security**: Defense in depth, monitoring, access control

#### Features
- ✨ Real-time streaming responses
- 📝 Markdown formatting for readability
- 💬 Conversation history maintained
- 🎯 Context-aware answers
- 🔄 Animated streaming indicator

**Note**: If live AI is unavailable, the system provides comprehensive sample responses based on your question keywords.

---

### 6. Threat Intelligence Search

**What it does**: Search for information about specific CVEs, vulnerabilities, or threats.

**How to use**:

#### Search for Threats
1. Enter search query:
   - CVE number (e.g., "CVE-2024-1234")
   - Vulnerability name (e.g., "Log4Shell")
   - Threat name (e.g., "WannaCry ransomware")
   - Attack type (e.g., "SQL injection")
2. Click "Search" button
3. View AI-generated analysis

#### Example Searches
- "CVE-2024-1234"
- "Log4Shell vulnerability"
- "WannaCry ransomware"
- "SQL injection attacks"

#### What You Get
- Threat description
- Indicators of compromise
- Mitigation strategies
- Recent incidents
- Source URLs

---

### 7. Security News Feed ⭐

**What it does**: Displays latest cybersecurity news and updates.

**How to use**:

#### Browse News
- View news article cards with:
  - Featured image
  - Article title
  - Description
  - Publication time
  - Source name
  - Category badge

#### Auto-Refresh
- **Enabled by default**: News updates every 5 minutes
- **Toggle ON/OFF**: Click "Auto-Refresh ON/OFF" button
- **Status Indicator**: Shows when auto-refresh is active
- **Last Update Time**: Displays exact time of last refresh

#### Manual Refresh
- Click "Refresh Now" button
- Spinning icon shows loading
- Toast notification confirms update

#### Read Articles
- Click "Read More" button on any article
- Opens full article in new tab
- External link to original source

#### Sample News Topics
When live news is unavailable, you'll see sample articles about:
1. Zero-day vulnerabilities
2. Ransomware attacks
3. Phishing campaigns
4. AI-powered security tools
5. Data breaches
6. Supply chain attacks

**Note**: Toast notification indicates when sample data is shown.

---

## 🎨 Understanding Visual Elements

### Color Coding
- 🔴 **Red (Critical)**: Immediate action required
- 🟠 **Orange (High)**: Urgent attention needed
- 🟡 **Yellow (Medium)**: Monitor closely
- 🟢 **Green (Low)**: Informational

### Icons
- 🛡️ **Shield**: Security and protection
- 📊 **Chart**: Analytics and metrics
- 🤖 **Bot**: AI-powered features
- 🔍 **Search**: Investigation
- 📰 **Newspaper**: News updates
- ⚡ **Bolt**: Quick actions
- 🎯 **Target**: Precision

### Animations
- **Hover Effects**: Cards zoom slightly on hover
- **Loading States**: Spinning icons and skeleton screens
- **Streaming Dots**: Bouncing dots during AI responses
- **Smooth Transitions**: 300ms transitions throughout

---

## 💡 Tips & Best Practices

### Rules Management
- ✅ Start with default rules and customize
- ✅ Use descriptive rule names
- ✅ Set appropriate severity levels
- ✅ Include clear recommended actions
- ✅ Test rules with sample data

### Telemetry Input
- ✅ Enter accurate metrics
- ✅ Use realistic values for testing
- ✅ Clear data between tests
- ✅ Run inference after each input

### AI Advisor
- ✅ Ask specific questions for best results
- ✅ Provide context in questions
- ✅ Use follow-up questions for clarity
- ✅ Try quick questions for examples
- ✅ Review sample responses for learning

### Security News
- ✅ Keep auto-refresh enabled
- ✅ Check timestamp for freshness
- ✅ Browse regularly for awareness
- ✅ Click through for full details

---

## 🔧 Troubleshooting

### No Content Showing

**Security News**:
- Check for toast notification about sample data
- Click "Refresh Now" to retry
- Sample articles will display if API unavailable
- Check browser console for error messages

**AI Advisor**:
- Sample responses provided automatically
- Check for toast notification
- Responses based on question keywords
- Try quick questions for guaranteed responses

### Buttons Not Working
- Ensure page is fully loaded
- Check for loading states (spinning icons)
- Wait for current operation to complete
- Refresh page if issue persists

### Data Not Saving
- Rules are saved to browser localStorage
- Clear browser cache may remove data
- Use "Reset to Default Rules" to restore defaults

---

## ⌨️ Keyboard Shortcuts

### AI Advisor
- **Enter**: Send message
- **Shift + Enter**: New line in input

### General
- **Esc**: Close dialogs
- **Tab**: Navigate between inputs
- **Space**: Toggle checkboxes

---

## 📊 Understanding Results

### Confidence Scores
- **90-100%**: Very high confidence
- **70-89%**: High confidence
- **50-69%**: Medium confidence
- **Below 50%**: Low confidence

### Match Indicators
- **MATCH**: Rule conditions met
- **NO MATCH**: Rule conditions not met

### Severity Levels
- **Critical**: Immediate threat, act now
- **High**: Serious threat, act soon
- **Medium**: Potential threat, monitor
- **Low**: Informational, be aware

---

## 🎯 Common Workflows

### Workflow 1: Threat Detection
1. Go to **Rules** → Review/create rules
2. Go to **Telemetry** → Input metrics
3. Click "Run Inference"
4. Go to **Results** → View threats
5. Review recommendations → Take action

### Workflow 2: Security Research
1. Go to **Threat Search**
2. Enter CVE or threat name
3. Click "Search"
4. Read analysis
5. Review mitigation strategies

### Workflow 3: AI Consultation
1. Go to **AI Advisor**
2. Type question or click quick question
3. Watch response stream
4. Ask follow-up questions
5. Get contextual answers

### Workflow 4: Stay Updated
1. Go to **Security News**
2. Enable "Auto-Refresh ON"
3. Browse articles
4. Click "Read More" for details
5. Auto-updates every 5 minutes

---

## 🆘 Getting Help

### In-App Help
- Hover over elements for tooltips
- Read page descriptions
- Check toast notifications
- Review sample data

### Documentation
- `README.md` - Project overview
- `FEATURES_GUIDE.md` - Detailed feature list
- `FIX_SUMMARY.md` - Recent fixes
- `API_INTEGRATION.md` - API details

### Console Logs
- Open browser developer tools (F12)
- Check Console tab for debug messages
- Look for error messages
- Report issues with console output

---

## 🎉 Quick Start Guide

### First Time Users
1. **Start at Dashboard** - Read overview
2. **Try AI Advisor** - Ask a quick question
3. **Browse Security News** - See latest updates
4. **Create a Rule** - Make your first detection rule
5. **Input Telemetry** - Enter sample metrics
6. **View Results** - See threat analysis

### 5-Minute Tour
1. Dashboard (1 min) - Overview
2. AI Advisor (2 min) - Ask 2-3 questions
3. Security News (1 min) - Browse articles
4. Rules (1 min) - View default rules

---

## 📱 Mobile Usage

The application is optimized for desktop but works on mobile:
- Responsive layout adapts to screen size
- Touch-friendly buttons and inputs
- Swipe to scroll through content
- Tap to expand/collapse details

---

## 🔒 Privacy & Security

- No personal data collected
- Rules stored locally in browser
- No account required
- External links open in new tabs
- Sample data used when APIs unavailable

---

## ✅ Feature Checklist

Use this to explore all features:

- [ ] View Dashboard overview
- [ ] Create a custom rule
- [ ] Edit an existing rule
- [ ] Delete a rule
- [ ] Input telemetry data
- [ ] Run inference analysis
- [ ] View threat results
- [ ] Ask AI Advisor a question
- [ ] Try quick questions
- [ ] Search for a CVE
- [ ] Browse security news
- [ ] Toggle auto-refresh
- [ ] Manual refresh news
- [ ] Read full article
- [ ] Expand threat details

---

## 🎓 Learning Resources

### Security Topics Covered
- Brute force attacks
- Ransomware protection
- SQL injection prevention
- Password security
- Phishing detection
- Data breach response
- Supply chain security
- Zero-day vulnerabilities

### Sample Questions to Try
1. "What is a brute force attack?"
2. "How do I protect against ransomware?"
3. "Explain SQL injection vulnerabilities"
4. "What are best practices for password security?"
5. "How do I detect phishing attempts?"
6. "What is multi-factor authentication?"
7. "How do I secure my network?"
8. "What is a zero-day vulnerability?"

---

**Need More Help?**
- Check the documentation files
- Review sample data and responses
- Open browser console for debug info
- Try different features to explore

**Enjoy using the Cyber Threat Analyzer!** 🛡️🔒
