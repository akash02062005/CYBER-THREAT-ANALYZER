import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { askSecurityAdvisor } from '@/services/api-service';
import { ArrowLeft, Bot, Send, User, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { MarkdownRenderer } from '@/components/ui/markdown-renderer';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function SecurityAdvisorPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: 'Hello! I\'m your AI Security Advisor. I can help you with:\n\n- Understanding cybersecurity threats\n- Analyzing security incidents\n- Recommending best practices\n- Explaining security concepts\n- Providing mitigation strategies\n\nWhat would you like to know?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);
    setIsStreaming(true);

    try {
      console.log('Sending message to AI advisor:', userMessage);
      const conversationHistory = messages.map(msg => ({
        role: msg.role,
        text: msg.text
      }));

      const stream = await askSecurityAdvisor(userMessage, conversationHistory);
      const reader = stream.getReader();
      const decoder = new TextDecoder();
      let accumulatedText = '';

      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const jsonStr = line.slice(6);
              if (jsonStr.trim() === '[DONE]') continue;
              
              const data = JSON.parse(jsonStr);
              const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
              
              if (text) {
                accumulatedText += text;
                setMessages(prev => {
                  const newMessages = [...prev];
                  newMessages[newMessages.length - 1] = {
                    role: 'model',
                    text: accumulatedText
                  };
                  return newMessages;
                });
              }
            } catch (e) {
              console.error('Error parsing stream chunk:', e);
            }
          }
        }
      }

      // If no response was received, provide a sample response
      if (accumulatedText === '') {
        console.log('No AI response received, using sample response');
        const sampleResponse = getSampleResponse(userMessage);
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = {
            role: 'model',
            text: sampleResponse
          };
          return newMessages;
        });
      }
    } catch (error) {
      console.error('Error getting AI response:', error);
      // Provide a helpful sample response instead of just an error
      const sampleResponse = getSampleResponse(userMessage);
      setMessages(prev => {
        const newMessages = [...prev];
        if (newMessages[newMessages.length - 1].role === 'model') {
          newMessages[newMessages.length - 1] = {
            role: 'model',
            text: sampleResponse
          };
        } else {
          newMessages.push({
            role: 'model',
            text: sampleResponse
          });
        }
        return newMessages;
      });
      toast({
        title: 'Using Sample Response',
        description: 'AI service unavailable. Showing sample answer.',
        variant: 'default'
      });
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
    }
  };

  const getSampleResponse = (question: string): string => {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes('brute force')) {
      return `# Brute Force Attack

A **brute force attack** is a trial-and-error method used by attackers to gain unauthorized access to systems by systematically trying all possible combinations of passwords or encryption keys.

## How It Works
- Attackers use automated tools to try thousands or millions of password combinations
- Can target login pages, encrypted files, or API endpoints
- Success depends on password complexity and security measures in place

## Protection Strategies
1. **Implement Rate Limiting**: Limit login attempts per time period
2. **Use Strong Passwords**: Require complex passwords with minimum length
3. **Enable Multi-Factor Authentication (MFA)**: Add an extra layer of security
4. **Account Lockout Policies**: Temporarily lock accounts after failed attempts
5. **CAPTCHA**: Implement CAPTCHA after several failed attempts
6. **Monitor and Alert**: Set up alerts for suspicious login patterns

## Detection Signs
- Multiple failed login attempts from same IP
- Login attempts at unusual times
- Attempts using common password patterns
- High volume of authentication requests`;
    }
    
    if (lowerQuestion.includes('ransomware')) {
      return `# Ransomware Protection

**Ransomware** is malicious software that encrypts your files and demands payment for the decryption key.

## Prevention Best Practices
1. **Regular Backups**: Maintain offline backups of critical data
2. **Keep Systems Updated**: Apply security patches promptly
3. **Email Security**: Train users to recognize phishing attempts
4. **Network Segmentation**: Isolate critical systems
5. **Endpoint Protection**: Use advanced anti-malware solutions
6. **Access Controls**: Implement least privilege principle

## If Infected
- **Isolate** the infected system immediately
- **Don't pay** the ransom (no guarantee of recovery)
- **Report** to law enforcement
- **Restore** from clean backups
- **Investigate** the attack vector

## Key Tools
- Backup solutions (3-2-1 rule)
- EDR (Endpoint Detection and Response)
- Email filtering and sandboxing
- Network monitoring tools`;
    }
    
    if (lowerQuestion.includes('sql injection') || lowerQuestion.includes('sqli')) {
      return `# SQL Injection Vulnerabilities

**SQL Injection (SQLi)** is a code injection technique that exploits security vulnerabilities in an application's database layer.

## How It Works
Attackers insert malicious SQL code into input fields, which gets executed by the database, potentially allowing them to:
- View sensitive data
- Modify or delete data
- Execute administrative operations
- Compromise the entire database server

## Prevention Methods
1. **Parameterized Queries**: Use prepared statements with bound parameters
2. **Input Validation**: Validate and sanitize all user inputs
3. **Least Privilege**: Database accounts should have minimal permissions
4. **WAF**: Deploy Web Application Firewall
5. **Error Handling**: Don't expose database errors to users
6. **Regular Testing**: Conduct security audits and penetration testing

## Example (Secure Code)
\`\`\`python
# Bad - Vulnerable
query = "SELECT * FROM users WHERE username = '" + username + "'"

# Good - Secure
query = "SELECT * FROM users WHERE username = ?"
cursor.execute(query, (username,))
\`\`\`

## Detection
- Monitor for unusual database queries
- Check logs for SQL syntax in input fields
- Use automated scanning tools`;
    }
    
    if (lowerQuestion.includes('password') || lowerQuestion.includes('authentication')) {
      return `# Password Security Best Practices

Strong authentication is the first line of defense against unauthorized access.

## Password Requirements
- **Minimum 12 characters** (longer is better)
- **Mix of character types**: uppercase, lowercase, numbers, symbols
- **Avoid common patterns**: no dictionary words, personal info, or sequences
- **Unique passwords**: different password for each account

## Advanced Security Measures
1. **Multi-Factor Authentication (MFA)**
   - Something you know (password)
   - Something you have (phone, token)
   - Something you are (biometric)

2. **Password Managers**
   - Generate strong, unique passwords
   - Securely store credentials
   - Auto-fill for convenience

3. **Passwordless Authentication**
   - Biometric authentication
   - Hardware security keys
   - Magic links via email

## For Organizations
- Enforce password policies
- Implement SSO (Single Sign-On)
- Regular security awareness training
- Monitor for compromised credentials
- Use adaptive authentication

## Red Flags
- Password reuse across sites
- Storing passwords in plain text
- Sharing passwords via insecure channels
- Never changing default passwords`;
    }
    
    // Default response for other questions
    return `# Security Advisory Response

Thank you for your question about: "${question}"

I'm currently operating in demonstration mode. Here are some general cybersecurity recommendations:

## General Security Best Practices

### 1. Defense in Depth
Implement multiple layers of security controls:
- Network security (firewalls, IDS/IPS)
- Application security (secure coding, testing)
- Data security (encryption, access controls)
- Physical security (access restrictions)

### 2. Regular Updates
- Keep all systems and software patched
- Update security tools and signatures
- Review and update security policies

### 3. User Awareness
- Conduct regular security training
- Simulate phishing attacks
- Promote security culture

### 4. Monitoring & Response
- Implement SIEM solutions
- Establish incident response procedures
- Conduct regular security audits

### 5. Access Management
- Principle of least privilege
- Regular access reviews
- Strong authentication methods

## Need More Specific Help?
For detailed analysis of your specific security concern, please try:
- Rephrasing your question with more details
- Using the Threat Search feature for CVE lookups
- Consulting with your security team

Would you like to know more about any specific security topic?`;
  };

  const quickQuestions = [
    'What is a brute force attack?',
    'How do I protect against ransomware?',
    'Explain SQL injection vulnerabilities',
    'What are the best practices for password security?',
    'How does a DDoS attack work?'
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
              </Link>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Bot className="w-8 h-8 text-primary" />
                AI Security Advisor
              </h1>
            </div>
            <p className="text-muted-foreground">
              Get expert cybersecurity advice powered by AI
            </p>
          </div>
        </div>

        <Card className="h-[600px] flex flex-col">
          <CardHeader className="border-b">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-full">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle>Chat with AI Advisor</CardTitle>
                <CardDescription>Ask any cybersecurity question</CardDescription>
              </div>
            </div>
          </CardHeader>

          <ScrollArea className="flex-1 p-6" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.role === 'model' && (
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-lg p-4 ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    {message.role === 'model' ? (
                      <div>
                        <MarkdownRenderer content={message.text} />
                        {isStreaming && index === messages.length - 1 && (
                          <span className="inline-flex items-center gap-1 ml-1 text-primary animate-pulse">
                            <span className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <span className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <span className="w-1 h-1 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="text-sm">{message.text}</p>
                    )}
                  </div>
                  {message.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-primary-foreground" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-primary animate-pulse" />
                  </div>
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <CardContent className="border-t p-4">
            {messages.length === 1 && (
              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => setInput(question)}
                      className="text-xs"
                    >
                      {question}
                    </Button>
                  ))}
                </div>
              </div>
            )}
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask a security question..."
                disabled={isLoading}
              />
              <Button onClick={handleSend} disabled={isLoading || !input.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
