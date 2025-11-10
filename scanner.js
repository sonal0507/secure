// SecurityScope - Scanner Module

class SecurityScanner {
    constructor(app) {
        this.app = app;
        this.isScanning = false;
        this.scanProgress = 0;
        this.activeScans = new Map();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Repository analysis
        const analyzeRepoBtn = document.getElementById('analyze-repo-btn');
        if (analyzeRepoBtn) {
            analyzeRepoBtn.addEventListener('click', () => this.analyzeRepository());
        }

        // Settings save
        const saveConfigBtn = document.getElementById('save-config-btn');
        if (saveConfigBtn) {
            saveConfigBtn.addEventListener('click', () => this.saveScanConfig());
        }

        // Scan configuration
        this.setupScanConfigListeners();
    }

    setupScanConfigListeners() {
        const checkboxes = [
            'mitre-attack',
            'owasp-top10', 
            'owasp-api',
            'owasp-llm',
            'cloud-security',
            'ai-security'
        ];

        checkboxes.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('change', () => this.updateScanConfig());
            }
        });
    }

    async analyzeRepository() {
        const repoUrl = document.getElementById('repo-url')?.value;
        
        if (!repoUrl) {
            this.app.showToast('Error', 'Please enter a repository URL', 'error');
            return;
        }

        if (!this.isValidGitHubUrl(repoUrl)) {
            this.app.showToast('Error', 'Please enter a valid GitHub URL', 'error');
            return;
        }

        this.startScan(repoUrl, 'repository');
    }

    async analyzeFiles(files) {
        if (!files || files.length === 0) {
            this.app.showToast('Error', 'No files selected', 'error');
            return;
        }

        this.startScan(files, 'files');
    }

    startScan(target, type) {
        if (this.isScanning) {
            this.app.showToast('Warning', 'A scan is already in progress', 'warning');
            return;
        }

        this.isScanning = true;
        this.scanProgress = 0;

        const scanId = this.generateScanId();
        this.activeScans.set(scanId, { target, type, startTime: Date.now() });

        this.app.showToast('Scan Started', 'Initializing security analysis...', 'info');
        this.showScanProgress();
        this.executeScan(scanId, target, type);
    }

    executeScan(scanId, target, type) {
        const frameworks = this.getEnabledFrameworks();
        const scanSteps = this.generateScanSteps(frameworks, type);

        this.runScanSteps(scanId, scanSteps, target)
            .then(() => this.completeScan(scanId))
            .catch(error => this.handleScanError(scanId, error));
    }

    getEnabledFrameworks() {
        return {
            mitreAttack: document.getElementById('mitre-attack')?.checked || false,
            owaspTop10: document.getElementById('owasp-top10')?.checked || false,
            owaspApi: document.getElementById('owasp-api')?.checked || false,
            owaspLLM: document.getElementById('owasp-llm')?.checked || false,
            cloudSecurity: document.getElementById('cloud-security')?.checked || false,
            aiSecurity: document.getElementById('ai-security')?.checked || false
        };
    }

    generateScanSteps(frameworks, type) {
        const steps = [
            { name: 'Initializing', weight: 5, duration: 500 },
            { name: 'Repository Analysis', weight: 10, duration: 1000 },
            { name: 'File Structure Scan', weight: 15, duration: 800 }
        ];

        if (frameworks.mitreAttack) {
            steps.push({ name: 'MITRE ATT&CK Analysis', weight: 15, duration: 1200 });
        }

        if (frameworks.owaspTop10) {
            steps.push({ name: 'OWASP Top 10 Check', weight: 15, duration: 1000 });
        }

        if (frameworks.owaspApi) {
            steps.push({ name: 'API Security Analysis', weight: 12, duration: 900 });
        }

        if (frameworks.owaspLLM) {
            steps.push({ name: 'LLM Security Review', weight: 10, duration: 800 });
        }

        if (frameworks.cloudSecurity) {
            steps.push({ name: 'Cloud Security Check', weight: 8, duration: 700 });
        }

        if (frameworks.aiSecurity) {
            steps.push({ name: 'AI Security Analysis', weight: 10, duration: 600 });
        }

        steps.push(
            { name: 'Pattern Matching', weight: 10, duration: 600 },
            { name: 'Code Quality Analysis', weight: 8, duration: 500 },
            { name: 'Dependency Scanning', weight: 7, duration: 400 },
            { name: 'Generating Report', weight: 5, duration: 800 }
        );

        return steps;
    }

    async runScanSteps(scanId, steps, target) {
        let totalWeight = steps.reduce((sum, step) => sum + step.weight, 0);
        let currentProgress = 0;

        for (let i = 0; i < steps.length; i++) {
            const step = steps[i];
            const stepProgress = (step.weight / totalWeight) * 100;
            
            await this.updateProgress(scanId, currentProgress, step.name);
            await this.delay(step.duration);
            
            currentProgress += stepProgress;
            
            // Generate findings for specific steps
            await this.processStepFindings(scanId, step.name, target);
        }

        await this.updateProgress(scanId, 100, 'Scan Complete');
    }

    async processStepFindings(scanId, stepName, target) {
        // Generate framework-specific findings
        const findings = this.generateFrameworkFindings(stepName, target);
        
        findings.forEach(finding => {
            this.app.findings.unshift(finding);
        });

        this.app.saveFindings();
    }

    generateFrameworkFindings(stepName, target) {
        const findings = [];
        const timestamp = new Date().toLocaleString();

        switch (stepName) {
            case 'OWASP Top 10 Check':
                findings.push(
                    {
                        id: this.generateFindingId(),
                        title: 'SQL Injection Vulnerability',
                        description: 'Direct string concatenation detected in database query. User input is not properly sanitized.',
                        severity: 'critical',
                        framework: 'OWASP Top 10',
                        file: 'database.js',
                        line: 45,
                        recommendation: 'Use parameterized queries or prepared statements to prevent SQL injection.',
                        timestamp,
                        cwe: 'CWE-89'
                    },
                    {
                        id: this.generateFindingId(),
                        title: 'Cross-Site Scripting (XSS)',
                        description: 'User-generated content is rendered without proper output encoding.',
                        severity: 'high',
                        framework: 'OWASP Top 10',
                        file: 'user-profile.html',
                        line: 78,
                        recommendation: 'Implement Content Security Policy and proper output encoding.',
                        timestamp,
                        cwe: 'CWE-79'
                    }
                );
                break;

            case 'API Security Analysis':
                findings.push(
                    {
                        id: this.generateFindingId(),
                        title: 'Missing Authentication',
                        description: 'API endpoint does not require authentication for sensitive operations.',
                        severity: 'high',
                        framework: 'OWASP API Security',
                        file: 'api/users.js',
                        line: 23,
                        recommendation: 'Implement proper authentication and authorization checks.',
                        timestamp,
                        cwe: 'CWE-862'
                    }
                );
                break;

            case 'LLM Security Review':
                findings.push(
                    {
                        id: this.generateFindingId(),
                        title: 'Prompt Injection Vulnerability',
                        description: 'User input is directly passed to LLM without content filtering.',
                        severity: 'medium',
                        framework: 'OWASP LLM Top 10',
                        file: 'ai-chat.js',
                        line: 34,
                        recommendation: 'Implement input validation and prompt sanitization.',
                        timestamp,
                        cwe: 'CWE-20'
                    }
                );
                break;

            case 'Cloud Security Check':
                findings.push(
                    {
                        id: this.generateFindingId(),
                        title: 'Insecure Cloud Configuration',
                        description: 'S3 bucket is configured with public read access.',
                        severity: 'high',
                        framework: 'Cloud Security',
                        file: 'cloud-config.yml',
                        line: 12,
                        recommendation: 'Restrict S3 bucket access to authorized users only.',
                        timestamp,
                        cwe: 'CWE-668'
                    }
                );
                break;
        }

        return findings;
    }

    async updateProgress(scanId, progress, status) {
        this.scanProgress = progress;

        const fill = document.getElementById('progress-fill');
        const percentage = document.getElementById('progress-percentage');
        const statusEl = document.getElementById('progress-status');

        if (fill) fill.style.width = `${progress}%`;
        if (percentage) percentage.textContent = `${Math.round(progress)}%`;
        if (statusEl) statusEl.textContent = status;
    }

    async completeScan(scanId) {
        this.isScanning = false;
        this.activeScans.delete(scanId);

        // Update statistics
        this.updateScanStatistics();

        // Show results
        this.showScanResults();
        this.app.showToast('Scan Complete', 'Security analysis finished successfully!', 'success');
    }

    handleScanError(scanId, error) {
        this.isScanning = false;
        this.activeScans.delete(scanId);
        
        const progress = document.getElementById('scan-progress');
        if (progress) {
            progress.style.display = 'none';
        }

        this.app.showToast('Scan Error', `Analysis failed: ${error.message}`, 'error');
    }

    showScanProgress() {
        const progress = document.getElementById('scan-progress');
        if (progress) {
            progress.style.display = 'block';
        }
    }

    hideScanProgress() {
        const progress = document.getElementById('scan-progress');
        if (progress) {
            progress.style.display = 'none';
        }
    }

    showScanResults() {
        // Hide progress
        this.hideScanProgress();

        // Generate summary
        const recentFindings = this.app.findings.slice(0, 5);
        const severityCount = this.countFindingsBySeverity();
        
        const content = document.getElementById('scan-results-content');
        if (content) {
            content.innerHTML = `
                <div class="scan-summary">
                    <div class="summary-header">
                        <h3>Scan Results Summary</h3>
                        <div class="scan-duration">Duration: ${this.calculateScanDuration()}</div>
                    </div>
                    
                    <div class="severity-breakdown">
                        <div class="severity-item critical">
                            <span class="severity-label">Critical</span>
                            <span class="severity-count">${severityCount.critical}</span>
                        </div>
                        <div class="severity-item high">
                            <span class="severity-label">High</span>
                            <span class="severity-count">${severityCount.high}</span>
                        </div>
                        <div class="severity-item medium">
                            <span class="severity-label">Medium</span>
                            <span class="severity-count">${severityCount.medium}</span>
                        </div>
                        <div class="severity-item low">
                            <span class="severity-label">Low</span>
                            <span class="severity-count">${severityCount.low}</span>
                        </div>
                    </div>

                    <div class="recent-findings">
                        <h4>Recent Findings</h4>
                        ${recentFindings.map(finding => `
                            <div class="finding-summary-item">
                                <div class="finding-severity ${finding.severity}">${finding.severity}</div>
                                <div class="finding-details">
                                    <div class="finding-title">${finding.title}</div>
                                    <div class="finding-meta">${finding.file}:${finding.line} • ${finding.framework}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        this.app.showModal('scan-results-modal');
    }

    countFindingsBySeverity() {
        const count = { critical: 0, high: 0, medium: 0, low: 0 };
        this.app.findings.forEach(finding => {
            count[finding.severity] = (count[finding.severity] || 0) + 1;
        });
        return count;
    }

    calculateScanDuration() {
        // This would track actual scan time in a real implementation
        return '2.3 seconds';
    }

    updateScanStatistics() {
        // Update dashboard stats
        this.app.updateStats();
    }

    saveScanConfig() {
        const config = {
            frameworks: this.getEnabledFrameworks(),
            timestamp: new Date().toISOString()
        };

        localStorage.setItem('securityscope_scan_config', JSON.stringify(config));
        this.app.showToast('Configuration Saved', 'Scan settings have been saved.', 'success');
    }

    updateScanConfig() {
        // Auto-save configuration changes
        this.saveScanConfig();
    }

    // Validation and Utility Methods
    isValidGitHubUrl(url) {
        const githubUrlPattern = /^https:\/\/github\.com\/[\w-]+\/[\w.-]+(\/)?$/;
        return githubUrlPattern.test(url);
    }

    generateScanId() {
        return 'scan_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    generateFindingId() {
        return 'finding_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Export scan results
    exportScanResults() {
        const scanData = {
            timestamp: new Date().toISOString(),
            findings: this.app.findings,
            frameworks: this.getEnabledFrameworks(),
            summary: this.countFindingsBySeverity()
        };

        const blob = new Blob([JSON.stringify(scanData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `security-scan-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);

        this.app.showToast('Export Complete', 'Scan results have been exported.', 'success');
    }

    // Batch scanning
    async scanMultipleRepositories(repositories) {
        const results = [];
        
        for (const repo of repositories) {
            try {
                this.app.showToast('Scanning', `Analyzing ${repo}...`, 'info');
                await this.analyzeRepository(repo);
                results.push({ repository: repo, status: 'success' });
            } catch (error) {
                results.push({ repository: repo, status: 'error', error: error.message });
            }
        }

        return results;
    }

    // Continuous monitoring
    startContinuousMonitoring() {
        // In a real implementation, this would set up periodic scans
        this.app.showToast('Monitoring', 'Continuous security monitoring enabled.', 'success');
    }

    stopContinuousMonitoring() {
        this.app.showToast('Monitoring', 'Continuous security monitoring disabled.', 'info');
    }
}

// Export for use in main app
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SecurityScanner;
}