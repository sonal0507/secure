// SecurityScope - Data Management and Mock Data

class SecurityScopeData {
    constructor() {
        this.sampleRepositories = this.generateSampleRepositories();
        this.sampleFindings = this.generateSampleFindings();
        this.frameworks = this.getSecurityFrameworks();
        this.vulnerabilityPatterns = this.getVulnerabilityPatterns();
        this.scanTemplates = this.getScanTemplates();
    }

    // Sample Data Generation
    generateSampleRepositories() {
        return [
            {
                url: 'https://github.com/microsoft/vscode',
                name: 'vscode',
                language: 'TypeScript',
                description: 'Visual Studio Code',
                stars: 159000,
                forks: 28000,
                lastScan: '2 hours ago',
                issues: 3,
                size: 'Large',
                status: 'active',
                added: '2024-01-15'
            },
            {
                url: 'https://github.com/facebook/react',
                name: 'react',
                language: 'JavaScript',
                description: 'The library for web and native user interfaces',
                stars: 224000,
                forks: 45000,
                lastScan: '1 day ago',
                issues: 7,
                size: 'Large',
                status: 'active',
                added: '2024-01-10'
            },
            {
                url: 'https://github.com/python/cpython',
                name: 'cpython',
                language: 'Python',
                description: 'The Python programming language',
                stars: 48000,
                forks: 12000,
                lastScan: '3 days ago',
                issues: 1,
                size: 'Large',
                status: 'active',
                added: '2024-01-08'
            },
            {
                url: 'https://github.com/kubernetes/kubernetes',
                name: 'kubernetes',
                language: 'Go',
                description: 'Production-Grade Container Scheduling and Management',
                stars: 104000,
                forks: 38000,
                lastScan: '1 week ago',
                issues: 5,
                size: 'Large',
                status: 'active',
                added: '2024-01-05'
            },
            {
                url: 'https://github.com/vercel/next.js',
                name: 'next.js',
                language: 'TypeScript',
                description: 'The React Framework',
                stars: 127000,
                forks: 26000,
                lastScan: '5 hours ago',
                issues: 2,
                size: 'Large',
                status: 'active',
                added: '2024-01-12'
            },
            {
                url: 'https://github.com/django/django',
                name: 'django',
                language: 'Python',
                description: 'The Web framework for perfectionists with deadlines',
                stars: 79400,
                forks: 33000,
                lastScan: '2 days ago',
                issues: 0,
                size: 'Large',
                status: 'active',
                added: '2024-01-03'
            }
        ];
    }

    generateSampleFindings() {
        return [
            {
                id: 'finding_1',
                title: 'SQL Injection in User Authentication',
                description: 'User input is directly concatenated into SQL query without proper parameterization, allowing potential SQL injection attacks.',
                severity: 'critical',
                framework: 'OWASP Top 10',
                file: 'auth/login.js',
                line: 42,
                recommendation: 'Use parameterized queries or prepared statements to prevent SQL injection attacks. Implement input validation and use ORM frameworks when possible.',
                timestamp: '2 hours ago',
                cwe: 'CWE-89',
                category: 'Injection',
                confidence: 'high',
                cvss_score: 9.8
            },
            {
                id: 'finding_2',
                title: 'Cross-Site Scripting (XSS) Vulnerability',
                description: 'User data is displayed on the page without proper output encoding, allowing potential XSS attacks through malicious script execution.',
                severity: 'high',
                framework: 'OWASP Top 10',
                file: 'components/UserProfile.jsx',
                line: 78,
                recommendation: 'Implement proper output encoding, use Content Security Policy (CSP) headers, and validate all user input before rendering.',
                timestamp: '3 hours ago',
                cwe: 'CWE-79',
                category: 'Cross-Site Scripting',
                confidence: 'high',
                cvss_score: 8.1
            },
            {
                id: 'finding_3',
                title: 'Missing Authentication on API Endpoint',
                description: 'API endpoint for user data retrieval does not require authentication, potentially exposing sensitive user information.',
                severity: 'high',
                framework: 'OWASP API Security',
                file: 'api/users.js',
                line: 23,
                recommendation: 'Implement proper authentication and authorization checks. Add JWT token validation and role-based access control.',
                timestamp: '5 hours ago',
                cwe: 'CWE-862',
                category: 'Broken Authentication',
                confidence: 'medium',
                cvss_score: 7.5
            },
            {
                id: 'finding_4',
                title: 'Insecure Random Number Generation',
                description: 'Math.random() is used for generating session tokens and passwords, which is not cryptographically secure.',
                severity: 'medium',
                framework: 'CWE Top 25',
                file: 'utils/crypto.js',
                line: 15,
                recommendation: 'Use cryptographically secure random number generators like crypto.getRandomValues() or Web Crypto API.',
                timestamp: '1 day ago',
                cwe: 'CWE-330',
                category: 'Cryptographic Issues',
                confidence: 'high',
                cvss_score: 5.3
            },
            {
                id: 'finding_5',
                title: 'Insecure Direct Object Reference',
                description: 'Application directly references internal objects without proper access control validation.',
                severity: 'medium',
                framework: 'OWASP Top 10',
                file: 'controllers/FileController.java',
                line: 67,
                recommendation: 'Implement proper authorization checks for all object references. Use indirect reference maps to prevent IDOR attacks.',
                timestamp: '1 day ago',
                cwe: 'CWE-639',
                category: 'Broken Access Control',
                confidence: 'medium',
                cvss_score: 6.1
            },
            {
                id: 'finding_6',
                title: 'Server-Side Request Forgery (SSRF)',
                description: 'Application makes HTTP requests to URLs provided by users without proper validation.',
                severity: 'high',
                framework: 'OWASP Top 10',
                file: 'services/WebhookHandler.cs',
                line: 34,
                recommendation: 'Validate and sanitize all URL inputs. Use allowlists for permitted domains and implement network segmentation.',
                timestamp: '2 days ago',
                cwe: 'CWE-918',
                category: 'Server-Side Request Forgery',
                confidence: 'high',
                cvss_score: 8.6
            },
            {
                id: 'finding_7',
                title: 'Prompt Injection in AI Chat Interface',
                description: 'User input is directly passed to the LLM without content filtering, allowing prompt injection attacks.',
                severity: 'medium',
                framework: 'OWASP LLM Top 10',
                file: 'ai/ChatBot.js',
                line: 89,
                recommendation: 'Implement input validation, prompt sanitization, and content filtering for AI interactions.',
                timestamp: '3 days ago',
                cwe: 'CWE-20',
                category: 'Prompt Injection',
                confidence: 'high',
                cvss_score: 5.4
            },
            {
                id: 'finding_8',
                title: 'Insecure S3 Bucket Configuration',
                description: 'AWS S3 bucket is configured with public read access, potentially exposing sensitive data.',
                severity: 'high',
                framework: 'Cloud Security',
                file: 'deploy/s3-policy.json',
                line: 12,
                recommendation: 'Restrict S3 bucket access to authorized users only. Implement proper IAM policies and enable server-side encryption.',
                timestamp: '1 week ago',
                cwe: 'CWE-668',
                category: 'Cloud Misconfiguration',
                confidence: 'high',
                cvss_score: 7.8
            },
            {
                id: 'finding_9',
                title: 'Insecure Password Storage',
                description: 'User passwords are stored using weak hashing algorithm (MD5) instead of secure alternatives like bcrypt or Argon2.',
                severity: 'high',
                framework: 'OWASP Top 10',
                file: 'models/User.js',
                line: 56,
                recommendation: 'Use strong password hashing algorithms like bcrypt, scrypt, or Argon2 with appropriate salt and work factors.',
                timestamp: '1 week ago',
                cwe: 'CWE-916',
                category: 'Cryptographic Issues',
                confidence: 'high',
                cvss_score: 7.2
            },
            {
                id: 'finding_10',
                title: 'Missing Rate Limiting',
                description: 'API endpoints do not implement rate limiting, making them vulnerable to brute force and DoS attacks.',
                severity: 'medium',
                framework: 'OWASP API Security',
                file: 'api/auth.js',
                line: 91,
                recommendation: 'Implement rate limiting on all API endpoints. Use tools like express-rate-limit or similar middleware.',
                timestamp: '2 weeks ago',
                cwe: 'CWE-770',
                category: 'Rate Limiting',
                confidence: 'high',
                cvss_score: 5.8
            },
            {
                id: 'finding_11',
                title: 'Information Disclosure in Error Messages',
                description: 'Detailed error messages disclose sensitive information about the application structure and internal workings.',
                severity: 'low',
                framework: 'OWASP Top 10',
                file: 'middleware/errorHandler.js',
                line: 23,
                recommendation: 'Implement generic error messages for users. Log detailed errors server-side for debugging purposes.',
                timestamp: '2 weeks ago',
                cwe: 'CWE-209',
                category: 'Information Disclosure',
                confidence: 'medium',
                cvss_score: 3.1
            },
            {
                id: 'finding_12',
                title: 'Insecure JWT Token Implementation',
                description: 'JWT tokens are not properly validated and may be susceptible to algorithm confusion attacks.',
                severity: 'medium',
                framework: 'OWASP Top 10',
                file: 'auth/jwt.js',
                line: 15,
                recommendation: 'Use strong JWT libraries, validate algorithms, implement proper token expiration, and use secure key management.',
                timestamp: '3 weeks ago',
                cwe: 'CWE-347',
                category: 'Cryptographic Issues',
                confidence: 'high',
                cvss_score: 6.5
            }
        ];
    }

    getSecurityFrameworks() {
        return {
            mitre_attack: {
                id: 'mitre_attack',
                name: 'MITRE ATT&CK',
                description: 'Adversarial tactics, techniques, and procedures',
                categories: ['Initial Access', 'Execution', 'Persistence', 'Privilege Escalation', 'Defense Evasion', 'Credential Access', 'Discovery', 'Lateral Movement', 'Collection', 'Command and Control', 'Exfiltration', 'Impact'],
                enabled: true,
                weight: 20
            },
            owasp_top10: {
                id: 'owasp_top10',
                name: 'OWASP Top 10',
                description: 'Most critical web application security risks',
                categories: ['A01: Broken Access Control', 'A02: Cryptographic Failures', 'A03: Injection', 'A04: Insecure Design', 'A05: Security Misconfiguration', 'A06: Vulnerable Components', 'A07: Identification Failures', 'A08: Software Integrity Failures', 'A09: Logging Failures', 'A10: SSRF'],
                enabled: true,
                weight: 25
            },
            owasp_api: {
                id: 'owasp_api',
                name: 'OWASP API Security Top 10',
                description: 'API security risks and vulnerabilities',
                categories: ['API1: Broken Object Level Authorization', 'API2: Broken User Authentication', 'API3: Excessive Data Exposure', 'API4: Lack of Resources & Rate Limiting', 'API5: Broken Function Level Authorization', 'API6: Mass Assignment', 'API7: Security Misconfiguration', 'API8: Injection', 'API9: Improper Assets Management', 'API10: Insufficient Logging & Monitoring'],
                enabled: true,
                weight: 20
            },
            owasp_llm: {
                id: 'owasp_llm',
                name: 'OWASP LLM Top 10',
                description: 'Large Language Model security risks',
                categories: ['LLM01: Prompt Injection', 'LLM02: Insecure Output Handling', 'LLM03: Training Data Poisoning', 'LLM04: Model Denial of Service', 'LLM05: Supply Chain Vulnerabilities', 'LLM06: Sensitive Information Disclosure', 'LLM07: Insecure Plugin Design', 'LLM08: Excessive Agency', 'LLM09: Overreliance', 'LLM10: Model Theft'],
                enabled: true,
                weight: 15
            },
            cloud_security: {
                id: 'cloud_security',
                name: 'Cloud Security',
                description: 'Cloud infrastructure security assessment',
                categories: ['Identity & Access Management', 'Data Protection', 'Infrastructure Security', 'Network Security', 'Compliance & Governance', 'Incident Response'],
                enabled: true,
                weight: 15
            },
            ai_security: {
                id: 'ai_security',
                name: 'AI Security',
                description: 'AI/ML system security analysis',
                categories: ['Model Security', 'Data Poisoning', 'Adversarial Attacks', 'Privacy', 'Bias & Fairness', 'Model Explainability'],
                enabled: true,
                weight: 10
            }
        };
    }

    getVulnerabilityPatterns() {
        return {
            sql_injection: {
                patterns: [
                    /query\s*\+\s*['"]/gi,
                    /execute\s*\(\s*['"]/gi,
                    /SELECT\s+\*\s+FROM\s+\w+\s+WHERE\s+\w+\s*=\s*['"]/gi
                ],
                severity: 'critical',
                frameworks: ['OWASP Top 10'],
                description: 'SQL injection vulnerability detected'
            },
            xss: {
                patterns: [
                    /innerHTML\s*=.*\+.*/gi,
                    /document\.write\s*\(/gi,
                    /<.*>.*\+.*<\/.*>/gi
                ],
                severity: 'high',
                frameworks: ['OWASP Top 10'],
                description: 'Cross-site scripting vulnerability detected'
            },
            hardcoded_secrets: {
                patterns: [
                    /password\s*=\s*['"][^'"]{8,}['"]/gi,
                    /api[_-]?key\s*=\s*['"][^'"]{10,}['"]/gi,
                    /secret\s*=\s*['"][^'"]{10,}['"]/gi
                ],
                severity: 'high',
                frameworks: ['OWASP Top 10'],
                description: 'Hardcoded secret detected'
            },
            weak_crypto: {
                patterns: [
                    /MD5/gi,
                    /SHA1/gi,
                    /DES/gi,
                    /RC4/gi
                ],
                severity: 'medium',
                frameworks: ['OWASP Top 10', 'CWE Top 25'],
                description: 'Weak cryptographic algorithm detected'
            },
            insecure_random: {
                patterns: [
                    /Math\.random\(\)/gi,
                    /new\s+Random\(\)/gi
                ],
                severity: 'medium',
                frameworks: ['CWE Top 25'],
                description: 'Insecure random number generation'
            }
        };
    }

    getScanTemplates() {
        return {
            quick: {
                name: 'Quick Scan',
                description: 'Fast security assessment focusing on critical vulnerabilities',
                frameworks: ['OWASP Top 10'],
                depth: 'surface',
                estimatedTime: '30 seconds',
                enabled: true
            },
            standard: {
                name: 'Standard Scan',
                description: 'Comprehensive security analysis with all frameworks',
                frameworks: ['MITRE ATT&CK', 'OWASP Top 10', 'OWASP API', 'Cloud Security'],
                depth: 'standard',
                estimatedTime: '2-3 minutes',
                enabled: true
            },
            deep: {
                name: 'Deep Scan',
                description: 'Thorough analysis including AI security and compliance checks',
                frameworks: ['MITRE ATT&CK', 'OWASP Top 10', 'OWASP API', 'OWASP LLM', 'Cloud Security', 'AI Security'],
                depth: 'deep',
                estimatedTime: '5-10 minutes',
                enabled: true
            }
        };
    }

    // Data Management Methods
    getRepositories() {
        return this.sampleRepositories;
    }

    getFindings() {
        return this.sampleFindings;
    }

    getFindingsBySeverity(severity) {
        return this.sampleFindings.filter(finding => finding.severity === severity);
    }

    getFindingsByFramework(framework) {
        return this.sampleFindings.filter(finding => 
            finding.framework.toLowerCase().includes(framework.toLowerCase())
        );
    }

    searchFindings(query) {
        const searchTerm = query.toLowerCase();
        return this.sampleFindings.filter(finding => 
            finding.title.toLowerCase().includes(searchTerm) ||
            finding.description.toLowerCase().includes(searchTerm) ||
            finding.file.toLowerCase().includes(searchTerm) ||
            finding.framework.toLowerCase().includes(searchTerm)
        );
    }

    // Statistics Generation
    generateStatistics() {
        const findings = this.sampleFindings;
        const repositories = this.sampleRepositories;

        return {
            totalScans: findings.length + Math.floor(Math.random() * 50),
            criticalIssues: findings.filter(f => f.severity === 'critical').length,
            highIssues: findings.filter(f => f.severity === 'high').length,
            mediumIssues: findings.filter(f => f.severity === 'medium').length,
            lowIssues: findings.filter(f => f.severity === 'low').length,
            totalRepositories: repositories.length,
            activeRepositories: repositories.filter(r => r.status === 'active').length,
            averageScanTime: '2.3s',
            frameworksEnabled: Object.values(this.frameworks).filter(f => f.enabled).length,
            coverage: {
                'OWASP Top 10': 95,
                'MITRE ATT&CK': 88,
                'Cloud Security': 92,
                'API Security': 90,
                'LLM Security': 85
            }
        };
    }

    // Export/Import Methods
    exportData() {
        return {
            repositories: this.sampleRepositories,
            findings: this.sampleFindings,
            frameworks: this.frameworks,
            statistics: this.generateStatistics(),
            exportDate: new Date().toISOString(),
            version: '1.0.0'
        };
    }

    importData(data) {
        try {
            if (data.repositories) this.sampleRepositories = data.repositories;
            if (data.findings) this.sampleFindings = data.findings;
            if (data.frameworks) this.frameworks = { ...this.frameworks, ...data.frameworks };
            return true;
        } catch (error) {
            console.error('Failed to import data:', error);
            return false;
        }
    }

    // Validation Methods
    validateFinding(finding) {
        const required = ['title', 'description', 'severity', 'framework'];
        const missing = required.filter(field => !finding[field]);
        
        if (missing.length > 0) {
            return { valid: false, errors: missing };
        }

        const validSeverities = ['critical', 'high', 'medium', 'low'];
        if (!validSeverities.includes(finding.severity)) {
            return { valid: false, errors: ['Invalid severity level'] };
        }

        return { valid: true };
    }

    validateRepository(repository) {
        const required = ['url', 'name', 'language'];
        const missing = required.filter(field => !repository[field]);
        
        if (missing.length > 0) {
            return { valid: false, errors: missing };
        }

        // URL validation
        try {
            new URL(repository.url);
        } catch {
            return { valid: false, errors: ['Invalid URL format'] };
        }

        return { valid: true };
    }

    // Utility Methods
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    calculateRiskScore(findings) {
        const weights = { critical: 10, high: 7, medium: 4, low: 1 };
        const total = findings.reduce((sum, finding) => sum + (weights[finding.severity] || 0), 0);
        const maxPossible = findings.length * 10;
        return Math.round((total / maxPossible) * 100);
    }

    generateComplianceReport(frameworks = null) {
        const selectedFrameworks = frameworks || Object.keys(this.frameworks);
        const report = {
            timestamp: new Date().toISOString(),
            summary: {
                totalFindings: this.sampleFindings.length,
                complianceScore: 0,
                criticalIssues: 0,
                frameworksAssessed: selectedFrameworks.length
            },
            frameworks: [],
            recommendations: []
        };

        selectedFrameworks.forEach(frameworkId => {
            const framework = this.frameworks[frameworkId];
            if (framework) {
                const frameworkFindings = this.getFindingsByFramework(framework.name);
                const score = this.calculateFrameworkScore(frameworkFindings, framework);
                
                report.frameworks.push({
                    id: frameworkId,
                    name: framework.name,
                    score: score,
                    findings: frameworkFindings.length,
                    status: score > 80 ? 'compliant' : score > 60 ? 'partial' : 'non-compliant'
                });
            }
        });

        report.summary.complianceScore = Math.round(
            report.frameworks.reduce((sum, fw) => sum + fw.score, 0) / report.frameworks.length
        );

        return report;
    }

    calculateFrameworkScore(findings, framework) {
        if (findings.length === 0) return 100;
        
        const weights = { critical: 10, high: 7, medium: 4, low: 1 };
        const total = findings.reduce((sum, finding) => sum + (weights[finding.severity] || 0), 0);
        const maxPossible = findings.length * 10;
        
        return Math.max(0, 100 - (total / maxPossible) * 100);
    }
}

// Global data instance
window.securityData = new SecurityScopeData();

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SecurityScopeData;
}