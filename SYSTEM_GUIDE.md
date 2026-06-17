# Cyber Threat Analyzer Expert System - User Guide

## Overview

The Cyber Threat Analyzer Expert System is an intelligent web-based application designed to analyze cybersecurity threats through rule-based inference. It allows security professionals to define custom detection rules, input telemetry data, and receive real-time threat assessments with actionable recommendations.

## Key Features

### 1. Dashboard Home Page
- Clean, intuitive landing interface
- Quick navigation to all system sections
- Overview of system capabilities
- Step-by-step workflow guidance

### 2. Rule Management
- **View Rules**: Display all security rules in an organized card layout
- **Create Rules**: Define new detection rules with custom conditions
- **Edit Rules**: Modify existing rules and their parameters
- **Delete Rules**: Remove outdated or unnecessary rules
- **Enable/Disable**: Toggle rules on/off without deletion
- **Reset**: Restore default rule set with one click
- **Severity Levels**: Categorize threats as Low, Medium, High, or Critical

### 3. Condition Builder
- **Dynamic Conditions**: Add multiple conditions per rule
- **Fact Selection**: Choose from 7 telemetry metrics:
  - Failed login attempts
  - Distinct IP addresses
  - Port scan count
  - C2 server connections
  - Traffic spike percentage
  - Process anomaly detection
  - High CPU usage
- **Operators**: Support for >=, <=, ==, !=, >, <
- **Value Types**: Numeric and boolean inputs
- **Flexible Logic**: Combine conditions for complex detection patterns

### 4. Telemetry Input
- **Numeric Metrics**: Input fields for quantitative security data
- **Boolean Flags**: Checkboxes for anomaly indicators
- **Quick Scenarios**: Pre-configured test scenarios for demonstration
- **Clear Function**: Reset all inputs with one click
- **Run Inference**: Trigger analysis against all active rules

### 5. Threat Detection Results
- **Match Indicators**: Clear MATCH/NO MATCH badges
- **Confidence Scores**: Percentage-based confidence with visual progress bars
- **Severity Display**: Color-coded severity badges
- **Condition Details**: Expandable view showing which conditions passed/failed
- **Recommendations**: Actionable security advice for each threat
- **Summary Statistics**: Total threats, severity breakdown, highest priority

### 6. Data Persistence
- **Automatic Saving**: Rules persist in browser localStorage
- **Session Continuity**: Data survives page refreshes
- **Default Rules**: 7 pre-configured security rules included
- **Custom Rules**: User-created rules saved automatically

## How to Use

### Getting Started

1. **Explore the Dashboard**
   - Navigate to the home page to understand system capabilities
   - Review the "How It Works" section for workflow guidance

2. **Review Default Rules**
   - Go to "Rule Management" to see pre-configured detection rules
   - Understand the default threat detection patterns
   - Enable/disable rules as needed for your environment

3. **Input Telemetry Data**
   - Navigate to "Telemetry Input"
   - Enter current security metrics from your monitoring systems
   - Or use quick test scenarios to see the system in action

4. **Run Inference**
   - Click "Run Inference" to analyze the data
   - System automatically evaluates all active rules
   - Results page displays immediately

5. **Review Results**
   - Check the summary dashboard for threat overview
   - Review matched threats in priority order
   - Expand condition details to understand why rules matched
   - Follow recommended actions for each detected threat

### Creating Custom Rules

1. Click "Create Rule" in Rule Management
2. Enter a descriptive name and description
3. Select severity level (Low, Medium, High, Critical)
4. Add conditions:
   - Click "Add Condition"
   - Select a fact (telemetry metric)
   - Choose an operator
   - Enter a threshold value
   - Repeat for multiple conditions
5. Define threat response message
6. List recommendations (one per line)
7. Click "Create Rule" to save

### Editing Rules

1. Find the rule card in Rule Management
2. Click the "Edit" button
3. Modify any field as needed
4. Update conditions, add/remove as necessary
5. Click "Update Rule" to save changes

### Running Analysis

1. Go to Telemetry Input page
2. Enter current security metrics:
   - Failed login attempts
   - Number of distinct IPs
   - Port scan count
   - C2 connections detected
   - Traffic spike percentage
   - Check anomaly flags if applicable
3. Click "Run Inference"
4. Review results on the Results page

### Interpreting Results

**Confidence Score**: Percentage of conditions that passed
- 100% = All conditions met (definite match)
- 0% = No conditions met (no match)
- Partial = Some conditions met (investigate further)

**Severity Levels**:
- 🔴 **Critical**: Immediate action required (e.g., C2 communication)
- 🟠 **High**: Address within 1 hour (e.g., brute force attack)
- 🟡 **Medium**: Schedule investigation (e.g., port scanning)
- 🟢 **Low**: Monitor and document (e.g., minor login failures)

**Match Status**:
- **MATCH**: All conditions satisfied, threat detected
- **NO MATCH**: Conditions not met, no threat

## Default Rules Included

1. **Brute Force Attack Detection** (High)
   - Triggers on 10+ failed logins

2. **Distributed Attack Pattern** (Critical)
   - Triggers on 50+ distinct IPs with 5+ failed logins

3. **Port Scanning Activity** (Medium)
   - Triggers on 20+ port scans

4. **Command & Control Communication** (Critical)
   - Triggers on any C2 connections detected

5. **Abnormal Traffic Spike** (Medium)
   - Triggers on 200%+ traffic increase

6. **System Anomaly Detection** (High)
   - Triggers on process anomaly + high CPU usage

7. **Low-Level Threat Indicator** (Low)
   - Triggers on 3-9 failed logins

## Best Practices

### Rule Design
- Keep conditions specific and measurable
- Use multiple conditions for complex threats
- Set realistic thresholds based on your environment
- Document the reasoning in the description field
- Provide actionable recommendations

### Telemetry Input
- Use real data from your security monitoring tools
- Update regularly for continuous monitoring
- Test with various scenarios to validate rules
- Document unusual patterns or false positives

### Threat Response
- Prioritize Critical and High severity threats
- Follow recommendations in order listed
- Document all actions taken
- Review and refine rules based on results
- Adjust thresholds to reduce false positives

## Technical Details

### Architecture
- **Frontend**: React + TypeScript
- **UI Framework**: shadcn/ui + Tailwind CSS
- **State Management**: React Hooks + Context
- **Data Storage**: Browser localStorage
- **Inference Engine**: Custom rule-based system

### Data Flow
1. User defines rules with conditions
2. Rules stored in localStorage
3. User inputs telemetry data
4. Inference engine evaluates each rule
5. Results calculated with confidence scores
6. UI displays matches and recommendations

### Browser Compatibility
- Modern browsers with localStorage support
- Chrome, Firefox, Safari, Edge (latest versions)
- Responsive design for desktop and tablet

## Troubleshooting

**Rules not persisting?**
- Check browser localStorage is enabled
- Ensure cookies/storage not blocked
- Try clearing cache and reloading

**No results showing?**
- Verify telemetry data is entered
- Check that rules are enabled
- Ensure conditions are properly configured

**False positives?**
- Adjust condition thresholds
- Add more specific conditions
- Review rule logic and operators

**Performance issues?**
- Reduce number of active rules
- Simplify complex condition sets
- Clear browser cache

## Security Considerations

- All data stored locally in browser
- No data transmitted to external servers
- Rules and telemetry remain private
- Clear localStorage to remove all data
- Use in secure, trusted environments

## Support & Feedback

This is a demonstration expert system for educational and professional use. Customize rules and thresholds based on your specific security environment and requirements.
