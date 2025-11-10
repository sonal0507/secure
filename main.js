// SecurityScope - Main Application JavaScript

class SecurityScopeApp {
    constructor() {
        this.currentSection = 'dashboard';
        this.isDarkMode = true;
        this.notifications = [];
        this.repositories = [];
        this.findings = [];
        this.settings = this.loadSettings();
        this.init();
    }

    init() {
        this.showLoadingScreen();
        this.setupEventListeners();
        this.loadStoredData();
        this.updateUI();
        this.hideLoadingScreen();
        this.showWelcomeToast();
    }

    // Loading and Initialization
    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.remove('hidden');
        }
    }

    hideLoadingScreen() {
        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            if (loadingScreen) {
                loadingScreen.classList.add('hidden');
            }
        }, 1500);
    }

    showWelcomeToast() {
        this.showToast('Welcome to SecurityScope!', 'Your autonomous security research tool is ready.', 'success');
    }

    // Event Listeners
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchSection(e.target.dataset.section);
            });
        });

        // Header actions
        this.setupHeaderEventListeners();

        // Dashboard actions
        this.setupDashboardEventListeners();

        // Modal events
        this.setupModalEventListeners();

        // Keyboard shortcuts
        this.setupKeyboardShortcuts();

        // File upload
        this.setupFileUpload();

        // Theme toggle
        this.setupThemeToggle();
    }

    setupHeaderEventListeners() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        const notificationBtn = document.getElementById('notification-btn');
        if (notificationBtn) {
            notificationBtn.addEventListener('click', () => this.showNotifications());
        }
    }

    setupDashboardEventListeners() {
        const quickScanBtn = document.getElementById('quick-scan-btn');
        if (quickScanBtn) {
            quickScanBtn.addEventListener('click', () => this.startQuickScan());
        }

        const connectGitHubBtn = document.getElementById('connect-github-btn');
        if (connectGitHubBtn) {
            connectGitHubBtn.addEventListener('click', () => this.showGitHubModal());
        }
    }

    setupModalEventListeners() {
        // Finding modal
        const closeFindingModal = document.getElementById('close-finding-modal');
        if (closeFindingModal) {
            closeFindingModal.addEventListener('click', () => this.closeModal('finding-modal'));
        }

        // Add repo modal
        const closeAddRepoModal = document.getElementById('close-add-repo-modal');
        if (closeAddRepoModal) {
            closeAddRepoModal.addEventListener('click', () => this.closeModal('add-repo-modal'));
        }

        const confirmAddRepoBtn = document.getElementById('confirm-add-repo-btn');
        if (confirmAddRepoBtn) {
            confirmAddRepoBtn.addEventListener('click', () => this.addRepository());
        }

        // Scan results modal
        const closeScanResultsModal = document.getElementById('close-scan-results-modal');
        if (closeScanResultsModal) {
            closeScanResultsModal.addEventListener('click', () => this.closeModal('scan-results-modal'));
        }

        // Modal overlay click
        const modalOverlay = document.getElementById('modal-overlay');
        if (modalOverlay) {
            modalOverlay.addEventListener('click', (e) => {
                if (e.target === modalOverlay) {
                    this.closeAllModals();
                }
            });
        }
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case '1':
                        e.preventDefault();
                        this.switchSection('dashboard');
                        break;
                    case '2':
                        e.preventDefault();
                        this.switchSection('scanner');
                        break;
                    case '3':
                        e.preventDefault();
                        this.switchSection('repositories');
                        break;
                    case '4':
                        e.preventDefault();
                        this.switchSection('findings');
                        break;
                    case '5':
                        e.preventDefault();
                        this.switchSection('settings');
                        break;
                    case 's':
                        e.preventDefault();
                        this.startQuickScan();
                        break;
                }
            }
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
        });
    }

    setupFileUpload() {
        const uploadArea = document.getElementById('upload-area');
        const fileInput = document.getElementById('file-input');

        if (uploadArea && fileInput) {
            uploadArea.addEventListener('click', () => fileInput.click());
            uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
            uploadArea.addEventListener('dragleave', this.handleDragLeave.bind(this));
            uploadArea.addEventListener('drop', this.handleDrop.bind(this));
            fileInput.addEventListener('change', this.handleFileSelect.bind(this));
        }
    }

    setupThemeToggle() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            this.updateThemeIcon();
        }
    }

    // Navigation
    switchSection(sectionName) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionName}"]`)?.classList.add('active');

        // Update sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionName)?.classList.add('active');

        this.currentSection = sectionName;

        // Load section-specific data
        this.loadSectionData(sectionName);
    }

    loadSectionData(sectionName) {
        switch (sectionName) {
            case 'dashboard':
                this.loadDashboardData();
                break;
            case 'repositories':
                this.loadRepositoriesData();
                break;
            case 'findings':
                this.loadFindingsData();
                break;
            case 'settings':
                this.loadSettingsData();
                break;
        }
    }

    // Dashboard
    loadDashboardData() {
        this.updateStats();
        this.updateActivityList();
        this.updateNotificationCount();
    }

    updateStats() {
        const stats = this.calculateStats();
        
        // Update dashboard stats
        this.updateElement('total-scans', stats.totalScans);
        this.updateElement('critical-issues', stats.criticalIssues);
        this.updateElement('repositories-scanned', stats.repositories);
        this.updateElement('scan-time', `${stats.avgScanTime}s`);

        // Update findings summary
        this.updateElement('critical-count', stats.findings.critical);
        this.updateElement('high-count', stats.findings.high);
        this.updateElement('medium-count', stats.findings.medium);
        this.updateElement('low-count', stats.findings.low);
    }

    calculateStats() {
        return {
            totalScans: this.findings.length || 24,
            criticalIssues: this.findings.filter(f => f.severity === 'critical').length || 3,
            repositories: this.repositories.length || 12,
            avgScanTime: 2.3,
            findings: {
                critical: this.findings.filter(f => f.severity === 'critical').length || 3,
                high: this.findings.filter(f => f.severity === 'high').length || 7,
                medium: this.findings.filter(f => f.severity === 'medium').length || 12,
                low: this.findings.filter(f => f.severity === 'low').length || 5
            }
        };
    }

    updateActivityList() {
        const activityList = document.getElementById('activity-list');
        if (!activityList) return;

        const activities = this.generateActivities();
        activityList.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">${activity.icon}</div>
                <div class="activity-content">
                    <div class="activity-title">${activity.title}</div>
                    <div class="activity-time">${activity.time}</div>
                </div>
            </div>
        `).join('');
    }

    generateActivities() {
        return [
            {
                icon: '🔍',
                title: 'Security scan completed for vscode',
                time: '2 minutes ago'
            },
            {
                icon: '⚠️',
                title: 'Critical vulnerability found in react repository',
                time: '5 minutes ago'
            },
            {
                icon: '🛠️',
                title: 'AI patch generated for SQL injection',
                time: '1 hour ago'
            },
            {
                icon: '📊',
                title: 'Weekly security report generated',
                time: '2 hours ago'
            },
            {
                icon: '🔗',
                title: 'GitHub repository connected: angular/angular',
                time: '3 hours ago'
            }
        ];
    }

    // Quick Actions
    startQuickScan() {
        this.switchSection('scanner');
        this.showToast('Quick Scan', 'Starting rapid security analysis...', 'info');
        
        // Simulate scan progress
        setTimeout(() => {
            this.showScanProgress();
        }, 500);
    }

    showGitHubModal() {
        this.showModal('add-repo-modal');
    }

    // Repositories
    loadRepositoriesData() {
        const repoList = document.getElementById('repo-list');
        if (!repoList) return;

        const repos = this.getStoredRepositories();
        if (repos.length === 0) {
            repoList.innerHTML = `
                <div class="no-data">
                    <div class="no-data-icon">📂</div>
                    <div class="no-data-text">No repositories connected</div>
                    <button class="btn btn-primary" onclick="app.showGitHubModal()">Connect Repository</button>
                </div>
            `;
            return;
        }

        repoList.innerHTML = repos.map(repo => this.generateRepoCard(repo)).join('');
    }

    generateRepoCard(repo) {
        return `
            <div class="repo-card">
                <div class="repo-header">
                    <div class="repo-title">
                        <span>🔗</span>
                        ${repo.name}
                    </div>
                    <div class="repo-language">${repo.language}</div>
                </div>
                <div class="repo-stats">
                    <div class="repo-stat">
                        <span>🕒</span>
                        <span>Last scan: ${repo.lastScan || 'Never'}</span>
                    </div>
                    <div class="repo-stat">
                        <span>⚠️</span>
                        <span>${repo.issues || 0} issues found</span>
                    </div>
                </div>
                <div class="repo-actions">
                    <button class="btn btn-secondary" onclick="app.scanRepository('${repo.url}')">🔍 Scan</button>
                    <button class="btn btn-primary" onclick="app.viewRepositoryDetails('${repo.url}')">📊 Details</button>
                </div>
            </div>
        `;
    }

    addRepository() {
        const urlInput = document.getElementById('new-repo-url');
        const autoScan = document.getElementById('auto-scan-new');
        
        if (!urlInput || !urlInput.value) {
            this.showToast('Error', 'Please enter a repository URL', 'error');
            return;
        }

        const repo = {
            url: urlInput.value,
            name: urlInput.value.split('/').pop(),
            language: this.detectLanguage(urlInput.value),
            lastScan: null,
            issues: 0,
            added: new Date().toISOString()
        };

        this.repositories.push(repo);
        this.saveRepositories();
        
        this.closeModal('add-repo-modal');
        this.showToast('Success', 'Repository added successfully!', 'success');
        
        if (autoScan && autoScan.checked) {
            this.scanRepository(repo.url);
        }
    }

    detectLanguage(url) {
        const repoName = url.split('/').pop().toLowerCase();
        const ext = repoName.split('.').pop();
        
        const languageMap = {
            'js': 'JavaScript',
            'ts': 'TypeScript',
            'py': 'Python',
            'java': 'Java',
            'go': 'Go',
            'rs': 'Rust',
            'cpp': 'C++',
            'cs': 'C#',
            'php': 'PHP',
            'rb': 'Ruby'
        };
        
        return languageMap[ext] || 'Unknown';
    }

    // Findings
    loadFindingsData() {
        const findingsList = document.getElementById('findings-list');
        if (!findingsList) return;

        const severityFilter = document.getElementById('severity-filter');
        const severity = severityFilter ? severityFilter.value : 'all';

        let filteredFindings = this.findings;
        if (severity !== 'all') {
            filteredFindings = this.findings.filter(f => f.severity === severity);
        }

        if (filteredFindings.length === 0) {
            findingsList.innerHTML = `
                <div class="no-data">
                    <div class="no-data-icon">🛡️</div>
                    <div class="no-data-text">No security findings</div>
                    <div class="no-data-subtitle">Your code appears to be secure!</div>
                </div>
            `;
            return;
        }

        findingsList.innerHTML = filteredFindings.map(finding => this.generateFindingCard(finding)).join('');
    }

    generateFindingCard(finding) {
        return `
            <div class="finding-card" onclick="app.showFindingDetails('${finding.id}')">
                <div class="finding-header">
                    <div class="finding-severity ${finding.severity}">
                        ${finding.severity}
                    </div>
                    <div class="finding-framework">${finding.framework}</div>
                </div>
                <div class="finding-title">${finding.title}</div>
                <div class="finding-description">${finding.description}</div>
                <div class="finding-meta">
                    <span>📁 ${finding.file}</span>
                    <span>📍 Line ${finding.line}</span>
                    <span>🕒 ${finding.timestamp}</span>
                </div>
            </div>
        `;
    }

    showFindingDetails(findingId) {
        const finding = this.findings.find(f => f.id === findingId);
        if (!finding) return;

        const modal = document.getElementById('finding-modal');
        const content = document.getElementById('finding-modal-content');
        
        if (modal && content) {
            content.innerHTML = `
                <div class="finding-detail">
                    <div class="finding-detail-header">
                        <div class="finding-severity ${finding.severity}">${finding.severity}</div>
                        <div class="finding-framework">${finding.framework}</div>
                    </div>
                    <h3>${finding.title}</h3>
                    <p>${finding.description}</p>
                    <div class="finding-code">
                        <h4>Code Location:</h4>
                        <code>${finding.file}:${finding.line}</code>
                    </div>
                    <div class="finding-recommendation">
                        <h4>Recommendation:</h4>
                        <p>${finding.recommendation}</p>
                    </div>
                </div>
            `;
            this.showModal('finding-modal');
        }
    }

    // Scanner
    showScanProgress() {
        const progress = document.getElementById('scan-progress');
        if (!progress) return;

        progress.style.display = 'block';
        
        const fill = document.getElementById('progress-fill');
        const percentage = document.getElementById('progress-percentage');
        const status = document.getElementById('progress-status');
        
        if (!fill || !percentage || !status) return;

        let progressValue = 0;
        const statusMessages = [
            'Initializing scan...',
            'Analyzing code structure...',
            'Checking for vulnerabilities...',
            'Running security frameworks...',
            'Generating findings...',
            'Finalizing report...'
        ];

        const interval = setInterval(() => {
            progressValue += Math.random() * 15;
            if (progressValue > 100) progressValue = 100;

            fill.style.width = `${progressValue}%`;
            percentage.textContent = `${Math.round(progressValue)}%`;
            status.textContent = statusMessages[Math.floor((progressValue / 100) * statusMessages.length)];

            if (progressValue >= 100) {
                clearInterval(interval);
                this.completeScan();
            }
        }, 200);
    }

    completeScan() {
        const progress = document.getElementById('scan-progress');
        if (progress) {
            setTimeout(() => {
                progress.style.display = 'none';
                this.showScanResults();
            }, 1000);
        }
    }

    showScanResults() {
        // Generate mock findings
        this.generateMockFindings();
        this.showModal('scan-results-modal');
        this.showToast('Scan Complete', 'Security analysis finished successfully!', 'success');
    }

    generateMockFindings() {
        const mockFindings = [
            {
                id: '1',
                title: 'SQL Injection Vulnerability',
                description: 'User input is directly concatenated into SQL query without proper sanitization.',
                severity: 'critical',
                framework: 'OWASP Top 10',
                file: 'app.js',
                line: 42,
                recommendation: 'Use parameterized queries or prepared statements to prevent SQL injection attacks.',
                timestamp: 'Just now'
            },
            {
                id: '2',
                title: 'Cross-Site Scripting (XSS)',
                description: 'User data is displayed without proper encoding, allowing potential XSS attacks.',
                severity: 'high',
                framework: 'OWASP Top 10',
                file: 'index.html',
                line: 156,
                recommendation: 'Implement proper output encoding and Content Security Policy (CSP) headers.',
                timestamp: 'Just now'
            },
            {
                id: '3',
                title: 'Insecure Random Number Generation',
                description: 'Math.random() is used for cryptographic operations, which is not cryptographically secure.',
                severity: 'medium',
                framework: 'CWE Top 25',
                file: 'auth.js',
                line: 23,
                recommendation: 'Use crypto.getRandomValues() or a proper cryptographically secure random number generator.',
                timestamp: 'Just now'
            }
        ];

        this.findings = [...mockFindings, ...this.findings];
        this.saveFindings();
    }

    // Settings
    loadSettingsData() {
        this.updateSettingsUI();
    }

    updateSettingsUI() {
        const settings = this.settings;
        
        // Update form fields
        this.setInputValue('openai-key', settings.openaiKey);
        this.setInputValue('github-token', settings.githubToken);
        this.setInputValue('scan-depth', settings.scanDepth);
        
        // Update checkboxes
        this.setCheckboxValue('dark-mode', settings.darkMode);
        this.setCheckboxValue('animations', settings.animations);
        this.setCheckboxValue('auto-scan', settings.autoScan);
        this.setCheckboxValue('email-notifications', settings.emailNotifications);
        this.setCheckboxValue('critical-only', settings.criticalOnly);
    }

    saveSettings() {
        this.settings = {
            openaiKey: this.getInputValue('openai-key'),
            githubToken: this.getInputValue('github-token'),
            scanDepth: this.getInputValue('scan-depth'),
            darkMode: this.getCheckboxValue('dark-mode'),
            animations: this.getCheckboxValue('animations'),
            autoScan: this.getCheckboxValue('auto-scan'),
            emailNotifications: this.getCheckboxValue('email-notifications'),
            criticalOnly: this.getCheckboxValue('critical-only')
        };

        this.saveSettingsToStorage();
        this.applySettings();
        this.showToast('Settings Saved', 'Your preferences have been updated.', 'success');
    }

    applySettings() {
        // Apply theme
        if (this.settings.darkMode !== this.isDarkMode) {
            this.toggleTheme();
        }

        // Apply animations
        document.body.style.setProperty('--animation-duration', 
            this.settings.animations ? '0.3s' : '0.01ms');
    }

    // File Upload Handlers
    handleDragOver(e) {
        e.preventDefault();
        e.currentTarget.classList.add('dragover');
    }

    handleDragLeave(e) {
        e.currentTarget.classList.remove('dragover');
    }

    handleDrop(e) {
        e.preventDefault();
        e.currentTarget.classList.remove('dragover');
        const files = Array.from(e.dataTransfer.files);
        this.processFiles(files);
    }

    handleFileSelect(e) {
        const files = Array.from(e.target.files);
        this.processFiles(files);
    }

    processFiles(files) {
        if (files.length === 0) return;
        
        this.showToast('File Upload', `Processing ${files.length} file(s)...`, 'info');
        this.showScanProgress();
    }

    // Theme Management
    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        document.body.classList.toggle('light-mode', !this.isDarkMode);
        this.updateThemeIcon();
        this.saveSettings();
    }

    updateThemeIcon() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.textContent = this.isDarkMode ? '🌙' : '☀️';
        }
    }

    // Modal Management
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        const overlay = document.getElementById('modal-overlay');
        if (modal && overlay) {
            overlay.classList.add('active');
            modal.classList.add('active');
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        const overlay = document.getElementById('modal-overlay');
        if (modal && overlay) {
            modal.classList.remove('active');
            overlay.classList.remove('active');
        }
    }

    closeAllModals() {
        const overlays = document.querySelectorAll('.modal-overlay');
        overlays.forEach(overlay => overlay.classList.remove('active'));
    }

    // Toast Notifications
    showToast(title, message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <div class="toast-header">
                <div class="toast-title">${title}</div>
                <button class="toast-close" onclick="this.parentElement.parentElement.remove()">✕</button>
            </div>
            <div class="toast-message">${message}</div>
        `;

        container.appendChild(toast);

        // Show toast
        setTimeout(() => toast.classList.add('show'), 100);

        // Auto remove
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 5000);

        this.notifications.push({ title, message, type, timestamp: new Date() });
        this.updateNotificationCount();
    }

    showNotifications() {
        if (this.notifications.length === 0) {
            this.showToast('Notifications', 'No new notifications', 'info');
            return;
        }

        const recent = this.notifications.slice(-5);
        const message = recent.map(n => `• ${n.title}: ${n.message}`).join('\n');
        this.showToast('Recent Notifications', message, 'info');
    }

    updateNotificationCount() {
        const count = document.getElementById('notification-count');
        if (count) {
            count.textContent = this.notifications.length;
            count.style.display = this.notifications.length > 0 ? 'block' : 'none';
        }
    }

    // Data Management
    loadStoredData() {
        this.repositories = this.getStoredRepositories();
        this.findings = this.getStoredFindings();
        this.isDarkMode = this.settings.darkMode !== false;
        document.body.classList.toggle('light-mode', !this.isDarkMode);
    }

    getStoredRepositories() {
        try {
            return JSON.parse(localStorage.getItem('securityscope_repositories') || '[]');
        } catch {
            return [];
        }
    }

    getStoredFindings() {
        try {
            return JSON.parse(localStorage.getItem('securityscope_findings') || '[]');
        } catch {
            return [];
        }
    }

    saveRepositories() {
        localStorage.setItem('securityscope_repositories', JSON.stringify(this.repositories));
    }

    saveFindings() {
        localStorage.setItem('securityscope_findings', JSON.stringify(this.findings));
    }

    saveSettingsToStorage() {
        localStorage.setItem('securityscope_settings', JSON.stringify(this.settings));
    }

    loadSettings() {
        try {
            return JSON.parse(localStorage.getItem('securityscope_settings') || '{}');
        } catch {
            return {};
        }
    }

    // Utility Methods
    updateElement(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    }

    getInputValue(id) {
        const element = document.getElementById(id);
        return element ? element.value : '';
    }

    setInputValue(id, value) {
        const element = document.getElementById(id);
        if (element && value) {
            element.value = value;
        }
    }

    getCheckboxValue(id) {
        const element = document.getElementById(id);
        return element ? element.checked : false;
    }

    setCheckboxValue(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.checked = value;
        }
    }

    // Export functionality
    exportData() {
        const data = {
            repositories: this.repositories,
            findings: this.findings,
            settings: this.settings,
            exportDate: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `securityscope-export-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new SecurityScopeApp();
});

// Service Worker Registration (for PWA functionality)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}