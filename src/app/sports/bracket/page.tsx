'use client';

import { useState } from 'react';
import { Trophy, Calendar, Users, Award, ChevronRight } from 'lucide-react';

const bracketData = {
    championship: 'Inter-Department Cricket Championship 2025',
    sport: 'Cricket',
    sportColor: '#3B82F6',
    format: 'Single Elimination',
    startDate: '2025-11-25',
    endDate: '2025-11-28',
    totalTeams: 8,

    rounds: [
        {
            name: 'Quarter Finals',
            matches: [
                {
                    id: 1,
                    team1: { name: 'CSE Thunder', score: '185/8', won: true },
                    team2: { name: 'EEE Lightning', score: '142/10', won: false },
                    date: '2025-11-25',
                    time: '10:00 AM',
                    status: 'completed',
                },
                {
                    id: 2,
                    team1: { name: 'ECE Warriors', score: '168/6', won: true },
                    team2: { name: 'IT Strikers', score: '165/9', won: false },
                    date: '2025-11-25',
                    time: '2:30 PM',
                    status: 'completed',
                },
                {
                    id: 3,
                    team1: { name: 'Mech Strikers', score: '195/7', won: true },
                    team2: { name: 'Aero Eagles', score: '178/10', won: false },
                    date: '2025-11-26',
                    time: '10:00 AM',
                    status: 'completed',
                },
                {
                    id: 4,
                    team1: { name: 'Civil Champions', score: '156/8', won: true },
                    team2: { name: 'Chemical Kings', score: '152/9', won: false },
                    date: '2025-11-26',
                    time: '2:30 PM',
                    status: 'completed',
                },
            ],
        },
        {
            name: 'Semi Finals',
            matches: [
                {
                    id: 5,
                    team1: { name: 'CSE Thunder', score: null, won: null },
                    team2: { name: 'ECE Warriors', score: null, won: null },
                    date: '2025-11-27',
                    time: '10:00 AM',
                    status: 'scheduled',
                },
                {
                    id: 6,
                    team1: { name: 'Mech Strikers', score: null, won: null },
                    team2: { name: 'Civil Champions', score: null, won: null },
                    date: '2025-11-27',
                    time: '2:30 PM',
                    status: 'scheduled',
                },
            ],
        },
        {
            name: 'Final',
            matches: [
                {
                    id: 7,
                    team1: { name: 'TBD', score: null, won: null },
                    team2: { name: 'TBD', score: null, won: null },
                    date: '2025-11-28',
                    time: '3:00 PM',
                    status: 'pending',
                },
            ],
        },
    ],
};

export default function ChampionshipBracketPage() {
    const [selectedMatch, setSelectedMatch] = useState<number | null>(null);

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Sports</span>
                    <span>›</span>
                    <span>Championship Tracking</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Tournament Bracket</span>
                </div>

                <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A]">{bracketData.championship}</h1>
                        <span
                            className="px-3 py-1.5 rounded-full text-sm font-semibold text-white"
                            style={{ backgroundColor: bracketData.sportColor }}
                        >
                            {bracketData.sport}
                        </span>
                    </div>
                    <p className="text-sm text-[#6B7280]">
                        {bracketData.format} • {new Date(bracketData.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(bracketData.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#DBEAFE] rounded-lg flex items-center justify-center">
                                <Users className="w-5 h-5 text-[#3B82F6]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Total Teams</div>
                                <div className="text-2xl font-semibold text-[#1A1A1A]">{bracketData.totalTeams}</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
                                <Trophy className="w-5 h-5 text-[#10B981]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Matches Completed</div>
                                <div className="text-2xl font-semibold text-[#10B981]">4/7</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                                <Calendar className="w-5 h-5 text-[#F59E0B]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Current Round</div>
                                <div className="text-lg font-semibold text-[#1A1A1A]">Semi Finals</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#F5F3FF] rounded-lg flex items-center justify-center">
                                <Award className="w-5 h-5 text-[#8B5CF6]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Champion</div>
                                <div className="text-lg font-semibold text-[#6B7280]">TBD</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tournament Bracket */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-8 overflow-x-auto">
                <div className="min-w-[1200px]">
                    <div className="flex gap-8 justify-center">
                        {bracketData.rounds.map((round, roundIndex) => (
                            <div key={roundIndex} className="flex-1">
                                {/* Round Title */}
                                <div className="text-center mb-6">
                                    <div className="inline-block px-6 py-2 bg-[#1A1A1A] text-white rounded-full text-sm font-bold">
                                        {round.name}
                                    </div>
                                </div>

                                {/* Matches */}
                                <div className="space-y-8">
                                    {round.matches.map((match, matchIndex) => (
                                        <div
                                            key={match.id}
                                            style={{
                                                marginTop: roundIndex > 0 ? `${matchIndex * (roundIndex * 50)}px` : '0',
                                            }}
                                        >
                                            <div
                                                className={`relative bg-white border-2 rounded-xl overflow-hidden transition-all cursor-pointer ${match.status === 'completed'
                                                        ? 'border-[#10B981] hover:shadow-lg'
                                                        : match.status === 'scheduled'
                                                            ? 'border-[#3B82F6] hover:shadow-lg'
                                                            : 'border-[#E5E7EB] hover:border-[#9CA3AF]'
                                                    }`}
                                                onClick={() => setSelectedMatch(match.id)}
                                            >
                                                {/* Match Header */}
                                                <div className="px-4 py-2 bg-[#F7F8FA] border-b border-[#E5E7EB] flex items-center justify-between">
                                                    <span className="text-xs font-semibold text-[#6B7280]">
                                                        Match #{match.id}
                                                    </span>
                                                    <span
                                                        className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${match.status === 'completed'
                                                                ? 'bg-[#D1FAE5] text-[#065F46]'
                                                                : match.status === 'scheduled'
                                                                    ? 'bg-[#DBEAFE] text-[#1E40AF]'
                                                                    : 'bg-[#F3F4F6] text-[#6B7280]'
                                                            }`}
                                                    >
                                                        {match.status}
                                                    </span>
                                                </div>

                                                {/* Team 1 */}
                                                <div
                                                    className={`px-4 py-3 border-b border-[#E5E7EB] flex items-center justify-between ${match.team1.won ? 'bg-[#D1FAE5]' : 'bg-white'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-2 flex-1">
                                                        {match.team1.won && (
                                                            <Trophy className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                                                        )}
                                                        <span
                                                            className={`text-sm font-semibold ${match.team1.won ? 'text-[#065F46]' : 'text-[#1A1A1A]'
                                                                }`}
                                                        >
                                                            {match.team1.name}
                                                        </span>
                                                    </div>
                                                    {match.team1.score && (
                                                        <span
                                                            className={`text-sm font-bold ${match.team1.won ? 'text-[#10B981]' : 'text-[#6B7280]'
                                                                }`}
                                                        >
                                                            {match.team1.score}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Team 2 */}
                                                <div
                                                    className={`px-4 py-3 flex items-center justify-between ${match.team2.won ? 'bg-[#D1FAE5]' : 'bg-white'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-2 flex-1">
                                                        {match.team2.won && (
                                                            <Trophy className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                                                        )}
                                                        <span
                                                            className={`text-sm font-semibold ${match.team2.won ? 'text-[#065F46]' : 'text-[#1A1A1A]'
                                                                }`}
                                                        >
                                                            {match.team2.name}
                                                        </span>
                                                    </div>
                                                    {match.team2.score && (
                                                        <span
                                                            className={`text-sm font-bold ${match.team2.won ? 'text-[#10B981]' : 'text-[#6B7280]'
                                                                }`}
                                                        >
                                                            {match.team2.score}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Match Time */}
                                                {match.date && (
                                                    <div className="px-4 py-2 bg-[#F7F8FA] border-t border-[#E5E7EB]">
                                                        <div className="text-xs text-[#6B7280]">
                                                            {new Date(match.date).toLocaleDateString('en-US', {
                                                                month: 'short',
                                                                day: 'numeric',
                                                            })}{' '}
                                                            • {match.time}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Connector Line */}
                                                {roundIndex < bracketData.rounds.length - 1 && (
                                                    <div className="absolute right-0 top-1/2 w-8 h-0.5 bg-[#E5E7EB] translate-x-full -translate-y-1/2" />
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}

                        {/* Champion */}
                        <div className="flex items-center">
                            <div className="w-48">
                                <div className="text-center mb-6">
                                    <div className="inline-block px-6 py-2 bg-gradient-to-r from-[#F59E0B] to-[#EF4444] text-white rounded-full text-sm font-bold">
                                        CHAMPION
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A] border-4 border-[#F59E0B] rounded-xl p-6 text-center">
                                    <Trophy className="w-16 h-16 text-[#F59E0B] mx-auto mb-4" />
                                    <div className="text-lg font-bold text-[#92400E]">To Be Decided</div>
                                    <div className="text-sm text-[#92400E] mt-2">Final on Nov 28</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="mt-6 bg-white rounded-xl border border-[#E5E7EB] p-6">
                <h3 className="text-sm font-semibold text-[#1A1A1A] mb-3">Legend</h3>
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-[#D1FAE5] border-2 border-[#10B981] rounded"></div>
                        <span className="text-sm text-[#6B7280]">Completed Match</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-white border-2 border-[#3B82F6] rounded"></div>
                        <span className="text-sm text-[#6B7280]">Scheduled Match</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-white border-2 border-[#E5E7EB] rounded"></div>
                        <span className="text-sm text-[#6B7280]">Pending Match</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-[#10B981]" />
                        <span className="text-sm text-[#6B7280]">Winner</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
