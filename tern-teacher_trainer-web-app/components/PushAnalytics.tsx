import React, { useMemo } from 'react';
import { PUSH_ANALYTICS, STUDENTS } from '../constants';
import type { PushAnalytics as PushAnalyticsType } from '../types';
import { IconUsers, IconClock, IconCheck, IconDownload } from '../constants';

interface PushAnalyticsProps {
    pushId: number | null;
    onBack: () => void;
}

const PushAnalytics: React.FC<PushAnalyticsProps> = ({ pushId, onBack }) => {
    const analytics = useMemo(() => {
        if (!pushId) return null;
        return PUSH_ANALYTICS.find(a => a.pushId === pushId);
    }, [pushId]);

    if (!analytics) {
        return (
            <div className="bg-surface p-6 rounded-lg shadow-md text-center">
                <p className="text-text-secondary mb-4">Select a push to view analytics</p>
                <button
                    onClick={onBack}
                    className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
                >
                    Back to List
                </button>
            </div>
        );
    }

    const completionRate = analytics.sent > 0 ? (analytics.completed / analytics.sent) * 100 : 0;
    const openRate = analytics.sent > 0 ? (analytics.opened / analytics.sent) * 100 : 0;
    const startRate = analytics.opened > 0 ? (analytics.started / analytics.opened) * 100 : 0;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-text-primary">Push Analytics</h2>
                <button
                    onClick={onBack}
                    className="px-4 py-2 bg-background text-text-primary rounded-lg hover:bg-background/50"
                >
                    Back
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-surface p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-text-secondary text-sm">Sent</span>
                        <IconUsers className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-3xl font-bold text-text-primary">{analytics.sent}</p>
                </div>
                <div className="bg-surface p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-text-secondary text-sm">Opened</span>
                        <IconCheck className="w-5 h-5 text-blue-500" />
                    </div>
                    <p className="text-3xl font-bold text-text-primary">{analytics.opened}</p>
                    <p className="text-sm text-text-secondary mt-1">{openRate.toFixed(1)}% open rate</p>
                </div>
                <div className="bg-surface p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-text-secondary text-sm">Started</span>
                        <IconClock className="w-5 h-5 text-yellow-500" />
                    </div>
                    <p className="text-3xl font-bold text-text-primary">{analytics.started}</p>
                    <p className="text-sm text-text-secondary mt-1">{startRate.toFixed(1)}% start rate</p>
                </div>
                <div className="bg-surface p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-text-secondary text-sm">Completed</span>
                        <IconCheck className="w-5 h-5 text-green-500" />
                    </div>
                    <p className="text-3xl font-bold text-text-primary">{analytics.completed}</p>
                    <p className="text-sm text-text-secondary mt-1">{completionRate.toFixed(1)}% completion</p>
                </div>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-surface p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Performance</h3>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between mb-1">
                                <span className="text-text-secondary">Average Score</span>
                                <span className="font-bold text-text-primary">{analytics.avgScore.toFixed(1)}%</span>
                            </div>
                            <div className="w-full bg-background rounded-full h-2">
                                <div
                                    className="bg-primary h-2 rounded-full"
                                    style={{ width: `${analytics.avgScore}%` }}
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-1">
                                <span className="text-text-secondary">Avg Time to Complete</span>
                                <span className="font-bold text-text-primary">{analytics.avgTimeToComplete.toFixed(1)} min</span>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-1">
                                <span className="text-text-secondary">Completion Rate</span>
                                <span className="font-bold text-text-primary">{completionRate.toFixed(1)}%</span>
                            </div>
                            <div className="w-full bg-background rounded-full h-2">
                                <div
                                    className="bg-green-500 h-2 rounded-full"
                                    style={{ width: `${completionRate}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-surface p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Export</h3>
                    <p className="text-text-secondary mb-4">Download detailed analytics data</p>
                    <button
                        onClick={() => {
                            // In a real app, this would generate and download CSV
                            console.log('Exporting analytics...', analytics);
                        }}
                        className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90"
                    >
                        <IconDownload className="w-5 h-5 mr-2" />
                        Export CSV
                    </button>
                </div>
            </div>

            {/* Per-Student Breakdown */}
            <div className="bg-surface p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-text-primary mb-4">Per-Student Breakdown</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b border-border text-text-secondary uppercase text-sm">
                            <tr>
                                <th className="p-3">Student</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Score</th>
                                <th className="p-3">Time</th>
                                <th className="p-3">Attempts</th>
                            </tr>
                        </thead>
                        <tbody>
                            {analytics.perStudent.map(perf => {
                                const student = STUDENTS.find(s => s.id === perf.studentId);
                                return (
                                    <tr key={perf.studentId} className="border-b border-border">
                                        <td className="p-3">
                                            <div className="flex items-center">
                                                <img
                                                    src={student?.avatarUrl}
                                                    alt={student?.name}
                                                    className="w-8 h-8 rounded-full mr-2"
                                                />
                                                <span className="font-medium text-text-primary">{student?.name}</span>
                                            </div>
                                        </td>
                                        <td className="p-3">
                                            <div className="flex flex-col gap-1">
                                                {perf.opened && <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">Opened</span>}
                                                {perf.started && <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded">Started</span>}
                                                {perf.completed && <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">Completed</span>}
                                                {!perf.opened && <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">Not Opened</span>}
                                            </div>
                                        </td>
                                        <td className="p-3">
                                            {perf.score !== undefined ? (
                                                <span className="font-semibold text-text-primary">{perf.score.toFixed(1)}%</span>
                                            ) : (
                                                <span className="text-text-secondary">-</span>
                                            )}
                                        </td>
                                        <td className="p-3">
                                            {perf.timeToComplete !== undefined ? (
                                                <span className="text-text-primary">{perf.timeToComplete.toFixed(1)} min</span>
                                            ) : (
                                                <span className="text-text-secondary">-</span>
                                            )}
                                        </td>
                                        <td className="p-3">
                                            <span className="text-text-primary">{perf.attempts}</span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PushAnalytics;

