'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ── data for each tab ──────────────────────────────────────── */

interface Tab {
    id: string;
    label: string;
    icon: string;
    terminal: { command: string; output: string[] };
    fileTree: { name: string; children?: { name: string; icon?: string }[] }[];
    preview: { type: 'table' | 'stats'; data: Record<string, string>[] | { label: string; value: string; change: string }[] };
    description: string;
    subDescription: string;
}

const tabs: Tab[] = [
    {
        id: 'analytics',
        label: 'Analytics',
        icon: '📊',
        terminal: {
            command: 'iba analytics --connect bigquery-prod',
            output: [
                '🚀 Connecting to BigQuery production...',
                '✓ Authenticated with service account',
                '✓ Found 24 datasets, 1,847 tables',
                '✓ Revenue dashboard synced',
                '✓ User metrics pipeline active',
                '',
                '📊 Dashboard ready at localhost:3000/analytics',
                'Done! Your analytics are live. 🎉',
            ],
        },
        fileTree: [
            {
                name: 'analytics', children: [
                    { name: 'revenue_dashboard.sql', icon: '📄' },
                    { name: 'user_metrics.sql', icon: '📄' },
                    { name: 'churn_analysis.py', icon: '🐍' },
                ],
            },
            {
                name: 'models', children: [
                    { name: 'dim_customers.yaml', icon: '📋' },
                    { name: 'fact_revenue.yaml', icon: '📋' },
                ],
            },
        ],
        preview: {
            type: 'table',
            data: [
                { metric: 'Monthly Revenue', value: '$2.4M', change: '+12.5%', status: '🟢' },
                { metric: 'Active Users', value: '18,429', change: '+8.2%', status: '🟢' },
                { metric: 'Churn Rate', value: '2.1%', change: '-0.8%', status: '🟢' },
                { metric: 'Avg. Session', value: '24m', change: '+3.1%', status: '🟡' },
            ],
        },
        description: 'Connect your data sources and get real-time analytics dashboards instantly.',
        subDescription: 'Add anything to your analytics context: SQL, Python models, dashboards, metrics. No limit.',
    },
    {
        id: 'documents',
        label: 'Documents',
        icon: '📁',
        terminal: {
            command: 'iba docs --scan /insurance/claims',
            output: [
                '🔍 Scanning document repository...',
                '✓ Found 3,847 documents',
                '✓ OCR processing complete',
                '✓ AI categorization: 98.2% accuracy',
                '✓ Full-text index built',
                '',
                '📁 Document hub ready',
                'All documents indexed and searchable. 🎉',
            ],
        },
        fileTree: [
            {
                name: 'insurance', children: [
                    { name: 'claims/', icon: '📂' },
                    { name: 'policies/', icon: '📂' },
                ],
            },
            {
                name: 'claims', children: [
                    { name: 'CLM-2024-001.pdf', icon: '📄' },
                    { name: 'CLM-2024-002.pdf', icon: '📄' },
                    { name: 'validation_rules.json', icon: '⚙️' },
                ],
            },
        ],
        preview: {
            type: 'table',
            data: [
                { document: 'CLM-2024-001', type: 'Auto Claim', status: '✅ Validated', confidence: '99.1%' },
                { document: 'CLM-2024-002', type: 'Property', status: '⏳ Processing', confidence: '94.7%' },
                { document: 'CLM-2024-003', type: 'Health', status: '✅ Validated', confidence: '97.3%' },
                { document: 'PLY-2024-100', type: 'Policy', status: '✅ Indexed', confidence: '99.8%' },
            ],
        },
        description: 'Scan, categorize, and index all your documents with AI-powered processing.',
        subDescription: 'OCR, auto-categorization, full-text search, and compliance validation — all automated.',
    },
    {
        id: 'claims',
        label: 'Claims',
        icon: '✅',
        terminal: {
            command: 'iba claims --process --auto-validate',
            output: [
                '⚙️ Starting claim processing pipeline...',
                '✓ 127 new claims loaded',
                '✓ Document validation: passed',
                '✓ Rule engine: 42 rules applied',
                '✓ Auto-approved: 89 claims',
                '✓ Flagged for review: 38 claims',
                '',
                '🎯 Processing complete — 70% auto-resolved',
                'Dashboard updated with latest status. 🎉',
            ],
        },
        fileTree: [
            {
                name: 'pipeline', children: [
                    { name: 'intake/', icon: '📥' },
                    { name: 'validation/', icon: '✅' },
                    { name: 'routing/', icon: '🔀' },
                ],
            },
            {
                name: 'rules', children: [
                    { name: 'auto_approve.json', icon: '⚙️' },
                    { name: 'fraud_detection.py', icon: '🐍' },
                    { name: 'compliance.yaml', icon: '📋' },
                ],
            },
        ],
        preview: {
            type: 'stats',
            data: [
                { label: 'Processed', value: '127', change: 'claims today' },
                { label: 'Auto-Resolved', value: '70%', change: '+15% vs last week' },
                { label: 'Avg. Time', value: '2.3m', change: '-40% faster' },
                { label: 'Accuracy', value: '99.1%', change: 'validation rate' },
            ],
        },
        description: 'Automate claim intake, validation, and routing with intelligent rules.',
        subDescription: 'From document intake to approval — process claims 10x faster with AI validation.',
    },
];

/* ── animated terminal ──────────────────────────────────────── */

function AnimatedTerminal({ command, output, isActive }: { command: string; output: string[]; isActive: boolean }) {
    const [typedCommand, setTypedCommand] = useState('');
    const [visibleLines, setVisibleLines] = useState(0);
    const [showCursor, setShowCursor] = useState(true);
    const termRef = useRef<HTMLDivElement>(null);

    const resetAndPlay = useCallback(() => {
        setTypedCommand('');
        setVisibleLines(0);
        setShowCursor(true);

        let charIdx = 0;
        const typeInterval = setInterval(() => {
            if (charIdx < command.length) {
                setTypedCommand(command.slice(0, charIdx + 1));
                charIdx++;
            } else {
                clearInterval(typeInterval);
                setShowCursor(false);
                let lineIdx = 0;
                const lineInterval = setInterval(() => {
                    if (lineIdx < output.length) {
                        setVisibleLines(lineIdx + 1);
                        lineIdx++;
                        if (termRef.current) {
                            termRef.current.scrollTop = termRef.current.scrollHeight;
                        }
                    } else {
                        clearInterval(lineInterval);
                    }
                }, 180);
            }
        }, 40);

        return () => { clearInterval(typeInterval); };
    }, [command, output]);

    useEffect(() => {
        if (!isActive) return;
        const cleanup = resetAndPlay();
        return cleanup;
    }, [isActive, resetAndPlay]);

    return (
        <div className="demo-terminal" ref={termRef}>
            <div className="demo-terminal__header">
                <div className="demo-terminal__dots">
                    <span style={{ background: '#ef4444' }} />
                    <span style={{ background: '#f59e0b' }} />
                    <span style={{ background: '#22c55e' }} />
                </div>
                <span className="demo-terminal__title">Terminal</span>
            </div>
            <div className="demo-terminal__body">
                <div className="demo-terminal__line">
                    <span className="demo-terminal__prompt">$</span>
                    <span className="demo-terminal__command">{typedCommand}</span>
                    {showCursor && <span className="demo-terminal__cursor">|</span>}
                </div>
                {output.slice(0, visibleLines).map((line, i) => (
                    <div key={i} className="demo-terminal__output-line">
                        {line}
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ── file tree ──────────────────────────────────────────────── */

function FileTree({ tree }: { tree: Tab['fileTree'] }) {
    return (
        <div className="demo-filetree">
            <div className="demo-filetree__header">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="var(--blue-600)"><rect x="1" y="1" width="6" height="6" rx="1" /><rect x="9" y="1" width="6" height="6" rx="1" /><rect x="1" y="9" width="6" height="6" rx="1" /><rect x="9" y="9" width="6" height="6" rx="1" /></svg>
                <span>Explorer</span>
            </div>
            {tree.map((folder, fi) => (
                <div key={fi} className="demo-filetree__folder">
                    <div className="demo-filetree__folder-name">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="var(--blue-500)" strokeWidth="1.5"><path d="M2 3l4 4-4 4" /></svg>
                        📂 {folder.name}
                    </div>
                    {folder.children?.map((file, ci) => (
                        <div key={ci} className="demo-filetree__file">
                            <span>{file.icon || '📄'}</span> {file.name}
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}

/* ── preview panel ──────────────────────────────────────────── */

function PreviewPanel({ preview }: { preview: Tab['preview'] }) {
    if (preview.type === 'stats') {
        const stats = preview.data as { label: string; value: string; change: string }[];
        return (
            <div className="demo-preview demo-preview--stats">
                <div className="demo-preview__header">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="var(--blue-600)"><path d="M2 14V6h3v8H2zm4.5 0V2H10v12H6.5zM11 14V8h3v6h-3z" /></svg>
                    <span>Summary</span>
                </div>
                <div className="demo-preview__stats-grid">
                    {stats.map((s, i) => (
                        <div key={i} className="demo-stat-card">
                            <div className="demo-stat-card__label">{s.label}</div>
                            <div className="demo-stat-card__value">{s.value}</div>
                            <div className="demo-stat-card__change">{s.change}</div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    const rows = preview.data as Record<string, string>[];
    const headers = Object.keys(rows[0]);

    return (
        <div className="demo-preview">
            <div className="demo-preview__header">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="var(--blue-600)"><path d="M1 3h14v2H1V3zm0 4h14v2H1V7zm0 4h10v2H1v-2z" /></svg>
                <span>Preview</span>
            </div>
            <div className="demo-preview__table-wrap">
                <table className="demo-preview__table">
                    <thead>
                        <tr>{headers.map((h) => <th key={h}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                        {rows.map((row, i) => (
                            <tr key={i}>{headers.map((h) => <td key={h}>{row[h]}</td>)}</tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

/* ── main component ─────────────────────────────────────────── */

export default function InteractiveDemo() {
    const [activeTab, setActiveTab] = useState('analytics');
    const activeData = tabs.find((t) => t.id === activeTab)!;

    return (
        <section className="interactive-demo section" id="how-it-works">
            <div className="container">
                <motion.div
                    className="interactive-demo__header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="section-label">⚡ See It in Action</span>
                    <h2 className="section-title">
                        Experience <span className="gradient-text">IBA</span> firsthand
                    </h2>
                    <p className="section-subtitle">
                        From connecting data to processing claims — see how IBA works in just a few commands.
                    </p>
                </motion.div>

                <div className="interactive-demo__tabs">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={`interactive-demo__tab ${activeTab === tab.id ? 'interactive-demo__tab--active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            <span>{tab.icon}</span>
                            {tab.label}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        className="interactive-demo__content"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.35 }}
                    >
                        <div className="interactive-demo__left">
                            <AnimatedTerminal
                                command={activeData.terminal.command}
                                output={activeData.terminal.output}
                                isActive={true}
                            />
                            <div className="interactive-demo__description">
                                <h3>{activeData.description}</h3>
                                <p>{activeData.subDescription}</p>
                            </div>
                        </div>
                        <div className="interactive-demo__right">
                            <FileTree tree={activeData.fileTree} />
                            <PreviewPanel preview={activeData.preview} />
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
