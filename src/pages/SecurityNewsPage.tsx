import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { fetchSecurityNews, type NewsArticle } from '@/services/api-service';
import { ArrowLeft, ExternalLink, Newspaper, RefreshCw, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function SecurityNewsPage() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const { toast } = useToast();

  const loadNews = async (showToast = false) => {
    setLoading(true);
    try {
      console.log('Fetching security news...');
      const response = await fetchSecurityNews(15);
      console.log('News response:', response);
      
      if (response.data && response.data.length > 0) {
        setNews(response.data);
        setLastUpdate(new Date());
        if (showToast) {
          toast({
            title: 'News Updated',
            description: `Loaded ${response.data.length} latest articles`,
          });
        }
      } else {
        // No news available, show sample data
        console.log('No news data available, using sample data');
        setNews(getSampleNews());
        setLastUpdate(new Date());
        toast({
          title: 'Using Sample Data',
          description: 'Live news unavailable. Showing sample articles.',
          variant: 'default'
        });
      }
    } catch (error) {
      console.error('Error loading news:', error);
      // Show sample data on error
      setNews(getSampleNews());
      setLastUpdate(new Date());
      toast({
        title: 'Using Sample Data',
        description: 'Live news unavailable. Showing sample articles.',
        variant: 'default'
      });
    } finally {
      setLoading(false);
    }
  };

  // Large pool of diverse cybersecurity news articles
  const getNewsPool = () => {
    const images = [
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
      'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&q=80',
      'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80',
      'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?w=800&q=80',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
      'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=800&q=80'
    ];

    const sources = [
      'CyberSecurity News', 'Security Weekly', 'InfoSec Daily', 'Tech Security',
      'Breach Report', 'Security Insights', 'Threat Intelligence', 'Security Today',
      'Cyber Defense', 'InfoSec Magazine', 'Security Affairs', 'Dark Reading'
    ];

    return [
      {
        title: 'Critical Zero-Day Vulnerability Discovered in Popular Web Framework',
        description: 'Security researchers have identified a critical zero-day vulnerability affecting millions of websites worldwide. The flaw allows remote code execution and requires immediate patching.',
      },
      {
        title: 'Ransomware Attack Targets Healthcare Organizations',
        description: 'A sophisticated ransomware campaign has been detected targeting healthcare providers, encrypting patient data and demanding cryptocurrency payments.',
      },
      {
        title: 'New Phishing Campaign Mimics Major Tech Companies',
        description: 'Cybercriminals are using advanced social engineering techniques to impersonate major technology companies, stealing credentials from unsuspecting users.',
      },
      {
        title: 'AI-Powered Security Tools Detect Advanced Persistent Threats',
        description: 'New artificial intelligence-based security solutions are showing promising results in detecting and preventing advanced persistent threats (APTs) in enterprise networks.',
      },
      {
        title: 'Data Breach Exposes Millions of User Records',
        description: 'A major data breach has been reported affecting a popular online service, exposing personal information of millions of users including emails and hashed passwords.',
      },
      {
        title: 'Security Experts Warn of Supply Chain Attacks',
        description: 'Industry experts are raising alarms about the increasing sophistication of supply chain attacks targeting software development pipelines and third-party dependencies.',
      },
      {
        title: 'Nation-State Hackers Target Critical Infrastructure',
        description: 'Government-backed threat actors have been observed conducting reconnaissance on critical infrastructure systems including power grids and water treatment facilities.',
      },
      {
        title: 'New Malware Strain Evades Traditional Antivirus Detection',
        description: 'Researchers discover a sophisticated malware variant that uses advanced evasion techniques to bypass signature-based detection systems and remain persistent.',
      },
      {
        title: 'Cloud Security Misconfiguration Leads to Massive Data Exposure',
        description: 'Improperly configured cloud storage buckets have exposed sensitive corporate data, highlighting the importance of proper cloud security practices.',
      },
      {
        title: 'IoT Botnet Launches Record-Breaking DDoS Attack',
        description: 'A massive distributed denial-of-service attack leveraging compromised IoT devices has set new records for attack volume and duration.',
      },
      {
        title: 'Cryptocurrency Exchange Suffers $100M Security Breach',
        description: 'Major cryptocurrency trading platform reports significant losses after attackers exploit vulnerabilities in their hot wallet infrastructure.',
      },
      {
        title: 'Mobile Banking Trojan Targets Android Users Worldwide',
        description: 'A new banking trojan has been discovered in the wild, capable of intercepting SMS messages and stealing two-factor authentication codes.',
      },
      {
        title: 'Security Patch Released for Critical Windows Vulnerability',
        description: 'Microsoft issues emergency security update addressing a critical vulnerability that could allow attackers to gain system-level access.',
      },
      {
        title: 'Deepfake Technology Used in Corporate CEO Fraud',
        description: 'Criminals leverage AI-generated deepfake audio to impersonate executives and authorize fraudulent wire transfers.',
      },
      {
        title: 'VPN Service Vulnerability Exposes User Traffic',
        description: 'Popular VPN provider patches critical flaw that could have allowed attackers to intercept and decrypt user traffic.',
      },
      {
        title: 'Insider Threat Results in Major Corporate Espionage Case',
        description: 'Former employee arrested for stealing trade secrets and selling confidential information to competitors.',
      },
      {
        title: 'New Linux Kernel Vulnerability Affects Millions of Servers',
        description: 'Critical privilege escalation vulnerability discovered in Linux kernel, prompting urgent updates across data centers worldwide.',
      },
      {
        title: 'Social Media Platform Faces Scrutiny Over Data Privacy',
        description: 'Investigation reveals unauthorized data sharing practices affecting millions of users, raising concerns about privacy compliance.',
      },
      {
        title: 'Quantum Computing Poses New Threat to Encryption Standards',
        description: 'Experts warn that advances in quantum computing could eventually break current encryption methods, prompting development of quantum-resistant algorithms.',
      },
      {
        title: 'Cybersecurity Skills Gap Reaches Critical Levels',
        description: 'Industry report highlights severe shortage of qualified cybersecurity professionals, with millions of positions remaining unfilled globally.',
      },
      {
        title: 'API Security Vulnerabilities Surge in Enterprise Applications',
        description: 'Research shows dramatic increase in API-related security incidents as organizations accelerate digital transformation initiatives.',
      },
      {
        title: 'Hackers Exploit Zero-Day in Popular Email Client',
        description: 'Attackers leverage previously unknown vulnerability in widely-used email software to deliver targeted malware campaigns.',
      },
      {
        title: 'Biometric Authentication System Bypassed by Researchers',
        description: 'Security team demonstrates methods to circumvent fingerprint and facial recognition systems, raising questions about biometric security.',
      },
      {
        title: 'Cybercrime-as-a-Service Market Continues to Expand',
        description: 'Underground marketplaces offering hacking tools and services to non-technical criminals see significant growth and sophistication.',
      },
      {
        title: 'Smart Home Devices Found Vulnerable to Remote Takeover',
        description: 'Multiple security flaws discovered in popular smart home products, allowing attackers to gain unauthorized access to home networks.',
      },
      {
        title: 'Financial Sector Faces Increased Cyber Threats',
        description: 'Banking institutions report surge in sophisticated cyber attacks targeting payment systems and customer accounts.',
      },
      {
        title: 'New Regulations Mandate Stricter Data Protection Standards',
        description: 'Government introduces comprehensive cybersecurity legislation requiring organizations to implement enhanced security controls.',
      },
      {
        title: 'Machine Learning Models Vulnerable to Adversarial Attacks',
        description: 'Researchers demonstrate how AI systems can be manipulated through carefully crafted inputs, raising concerns about ML security.',
      },
      {
        title: 'Browser Extension Caught Stealing User Credentials',
        description: 'Popular browser add-on removed from stores after discovery of malicious code designed to harvest login information.',
      },
      {
        title: 'Satellite Communication Systems Targeted by Hackers',
        description: 'Space-based infrastructure becomes new frontier for cyber warfare as attackers target satellite networks.',
      }
    ].map((article, index) => ({
      ...article,
      uuid: `article-${Date.now()}-${index}`,
      url: '#',
      image_url: images[Math.floor(Math.random() * images.length)],
      source: sources[Math.floor(Math.random() * sources.length)],
      categories: ['tech', 'security']
    }));
  };

  const getSampleNews = (): NewsArticle[] => {
    const pool = getNewsPool();
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 10);
    
    // Generate dynamic timestamps (within last 48 hours)
    return selected.map((article, index) => ({
      ...article,
      published_at: new Date(
        Date.now() - Math.floor(Math.random() * 48 * 60 * 60 * 1000)
      ).toISOString()
    })).sort((a, b) => 
      new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
    );
  };

  useEffect(() => {
    loadNews();
  }, []);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      loadNews(true);
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
              </Link>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Newspaper className="w-8 h-8 text-primary" />
                Security News Feed
              </h1>
            </div>
            <p className="text-muted-foreground">
              Latest cybersecurity news, threats, and security updates
            </p>
            {lastUpdate && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                Last updated: {lastUpdate.toLocaleTimeString()}
                {autoRefresh && <span className="text-primary">• Auto-refresh enabled</span>}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setAutoRefresh(!autoRefresh)}
              variant={autoRefresh ? 'default' : 'outline'}
              size="sm"
            >
              {autoRefresh ? 'Auto-Refresh ON' : 'Auto-Refresh OFF'}
            </Button>
            <Button onClick={() => loadNews(true)} disabled={loading} variant="outline">
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh Now
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-48 w-full rounded-lg bg-muted" />
                  <Skeleton className="h-6 w-3/4 bg-muted" />
                  <Skeleton className="h-4 w-full bg-muted" />
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : news.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Newspaper className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No security news available at the moment.</p>
              <Button onClick={() => loadNews()} className="mt-4">
                Try Again
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {news.map((article) => (
              <Card key={article.uuid} className="hover:shadow-lg transition-all overflow-hidden group">
                {article.image_url && (
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image_url}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      {article.categories[0] || 'Security'}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(article.published_at)}
                    </span>
                  </div>
                  <CardTitle className="text-lg line-clamp-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-3">
                    {article.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Source: {article.source}
                    </span>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button size="sm" variant="outline">
                        Read More
                        <ExternalLink className="w-3 h-3 ml-2" />
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
