'use client';

import { useState } from 'react';
import { Trophy, Calendar, MapPin, Users, TrendingUp, Play, CheckCircle, Clock } from 'lucide-react';

interface Team {
    name: string;
    wins: number;
    losses: number;
    points: number;
    position?: number;
}

interface Championship {
    id: number;
    name: string;
    sport: string;
    sportColor: string;
    format: string;
    startDate: string;
    endDate: string;
    status: 'ongoing' | 'upcoming' | 'completed';
    venue: string;
    totalTeams: number;
    matchesCompleted: number;
    matchesTotal: number;
    currentRound: string;
    teams: Team[];
}

const championships: Championship[] = [
    {
        id: 1,
        name: 'Inter-Department Cricket Championship',
        sport: 'Cricket',
        sportColor: '#3B82F6',
        format: 'Knockout',
        startDate: '2025-11-25',
        endDate: '2025-11-28',
        status: 'ongoing',
        venue: 'Sports Ground A',
        totalTeams: 8,
        matchesCompleted: 4,
        matchesTotal: 7,
        currentRound: 'Semi-Finals',
        teams: [
            { name: 'CSE Thunder', wins: 2, losses: 0, points: 4 },
            { name: 'ECE Warriors', wins: 2, losses: 0, points: 4 },
            { name: 'Mech Strikers', wins: 1, losses: 1, points: 2 },
            { name: 'Civil Champions', wins: 1, losses: 1, points: 2 },
        ],
    },
    {
        id: 2,
        name: 'Basketball League 2025',
        sport: 'Basketball',
        sportColor: '#F59E0B',
        format: 'Round Robin',
        startDate: '2025-11-20',
        endDate: '2025-11-30',
        status: 'ongoing',
        venue: 'Indoor Stadium',
        totalTeams: 6,
        matchesCompleted: 8,
        matchesTotal: 15,
        currentRound: 'League Stage',
        teams: [
            { name: 'Hoop Masters', wins: 4, losses: 0, points: 8 },
            { name: 'Court Kings', wins: 3, losses: 1, points: 6 },
            { name: 'Slam Dunkers', wins: 2, losses: 2, points: 4 },
            { name: 'Net Warriors', wins: 1, losses: 3, points: 2 },
        ],
    },
    {
        id: 3,
        name: 'Football Championship',
        sport: 'Football',
        sportColor: '#10B981',
        format: 'Knockout',
        startDate: '2025-12-01',
        endDate: '2025-12-05',
        status: 'upcoming',
        venue: 'Football Field',
        totalTeams: 12,
        matchesCompleted: 0,
        matchesTotal: 11,
        currentRound: 'Pre-Tournament',
        teams: [
            { name: 'Goal Crushers', wins: 0, losses: 0, points: 0 },
            { name: 'Kick Masters', wins: 0, losses: 0, points: 0 },
            { name: 'Strike Force', wins: 0, losses: 0, points: 0 },
            { name: 'Field Warriors', wins: 0, losses: 0, points: 0 },
        ],
    },
    {
        id: 4,
        name: 'Volleyball Tournament',
        sport: 'Volleyball',
        sportColor: '#EF4444',
        format: 'Round Robin',
        startDate: '2025-10-15',
        endDate: '2025-10-25',
        status: 'completed',
        venue: 'Sports Complex',
        totalTeams: 8,
        matchesCompleted: 28,
        matchesTotal: 28,
        currentRound: 'Tournament Ended',
        teams: [
            { name: 'Ace Servers', wins: 7, losses: 0, points: 14, position: 1 },
            { name: 'Spike Kings', wins: 5, losses: 2, points: 10, position: 2 },
            { name: 'Net Masters', wins: 4, losses: 3, points: 8, position: 3 },
            { name: 'Block Warriors', wins: 3, losses: 4, points: 6, position: 4 },
        ],
    },
];

const upcomingMatches = [
    {
        id: 1,
        championship: 'Inter-Department Cricket Championship',
        sport: 'Cricket',
        sportColor: '#3B82F6',
        team1: 'CSE Thunder',
        team2: 'ECE Warriors',
        date: '2025-11-27',
        time: '10:00 AM',
        venue: 'Sports Ground A',
        round: 'Semi-Final 1',
    },
    {
        id: 2,
        championship: 'Basketball League 2025',
        sport: 'Basketball',
        sportColor: '#F59E0B',
        team1: 'Hoop Masters',
        team2: 'Court Kings',
        date: '2025-11-26',
        time: '2:00 PM',
        venue: 'Indoor Stadium',
        round: 'League Match',
    },
    {
        id: 3,
        championship: 'Inter-Department Cricket Championship',
        sport: 'Cricket',
        sportColor: '#3B82F6',
        team1: 'Mech Strikers',
        team2: 'Civil Champions',
        date: '2025-11-27',
        time: '2:30 PM',
        venue: 'Sports Ground A',
        round: 'Semi-Final 2',
    },
];

export default function ChampionshipTrackingPage() {
    const [filterStatus, setFilterStatus] = useState('All');

    const statuses = ['All', 'ongoing', 'upcoming', 'completed'];

    const filteredChampionships = championships.filter(champ =>
        filterStatus === 'All' || champ.status === filterStatus
    );

    const stats = {
        total: championships.length,
        ongoing: championships.filter(c => c.status === 'ongoing').length,
        upcoming: championships.filter(c => c.status === 'upcoming').length,
        completed: championships.filter(c => c.status === 'completed').length,
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'ongoing':
                return <Play className="w-4 h-4" />;
            case 'upcoming':
                return <Clock className="w-4 h-4" />;
            case 'completed':
                return <CheckCircle className="w-4 h-4" />;
            default:
                return null;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'ongoing':
                return { bg: '#DBEAFE', text: '#1E40AF' };
            case 'upcoming':
                return { bg: '#FEF3C7', text: '#92400E' };
            case 'completed':
                return { bg: '#D1FAE5', text: '#065F46' };
            default:
                return { bg: '#F3F4F6', text: '#1F2937' };
        }
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Sports</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Championship Tracking</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Championship Tracking</h1>
                        <p className="text-sm text-[#6B7280]">Monitor ongoing tournaments and championship standings</p>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#F5F3FF] rounded-lg flex items-center justify-center">
                                <Trophy className="w-5 h-5 text-[#8B5CF6]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Total Championships</div>
                                <div className="text-2xl font-semibold text-[#1A1A1A]">{stats.total}</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#DBEAFE] rounded-lg flex items-center justify-center">
                                <Play className="w-5 h-5 text-[#3B82F6]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Ongoing</div>
                                <div className="text-2xl font-semibold text-[#3B82F6]">{stats.ongoing}</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#FEF3C7] rounded-lg flex items-center justify-center">
                                <Clock className="w-5 h-5 text-[#F59E0B]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Upcoming</div>
                                <div className="text-2xl font-semibold text-[#F59E0B]">{stats.upcoming}</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-[#E5E7EB] p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-[#D1FAE5] rounded-lg flex items-center justify-center">
                                <CheckCircle className="w-5 h-5 text-[#10B981]" />
                            </div>
                            <div>
                                <div className="text-sm text-[#6B7280]">Completed</div>
                                <div className="text-2xl font-semibold text-[#10B981]">{stats.completed}</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filter */}
                <div className="flex items-center gap-3">
                    {statuses.map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${filterStatus === status
                                ? 'bg-[#1A1A1A] text-white'
                                : 'bg-white border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F7F8FA]'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Upcoming Matches */}
            {filterStatus === 'All' || filterStatus === 'ongoing' ? (
                <div className="mb-8">
                    <h2 className="text-lg font-semibold text-[#1A1A1A] mb-4">Upcoming Matches</h2>
                    <div className="grid grid-cols-3 gap-4">
                        {upcomingMatches.map((match) => (
                            <div
                                key={match.id}
                                className="bg-white rounded-xl border border-[#E5E7EB] p-5 hover:shadow-md transition-all"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <span
                                        className="px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                                        style={{ backgroundColor: match.sportColor }}
                                    >
                                        {match.sport}
                                    </span>
                                    <span className="text-xs font-semibold text-[#6B7280]">{match.round}</span>
                                </div>

                                <div className="mb-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-semibold text-[#1A1A1A]">{match.team1}</span>
                                    </div>
                                    <div className="text-center text-xs text-[#6B7280] mb-2">VS</div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-[#1A1A1A]">{match.team2}</span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-[#E5E7EB]">
                                    <div className="flex items-center gap-4 text-xs text-[#6B7280]">
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            <span>{new Date(match.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            <span>{match.time}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-[#6B7280] mt-2">
                                        <MapPin className="w-3 h-3" />
                                        <span>{match.venue}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : null}

            {/* Championships */}
            <div className="space-y-6">
                {filteredChampionships.map((championship) => (
                    <div
                        key={championship.id}
                        className="bg-white rounded-xl border border-[#E5E7EB] overflow-hidden hover:shadow-lg transition-all"
                    >
                        {/* Header */}
                        <div
                            className="h-32 relative p-6"
                            style={{
                                background: `linear-gradient(135deg, ${championship.sportColor}20 0%, ${championship.sportColor}40 100%)`,
                            }}
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-xl font-bold text-[#1A1A1A]">{championship.name}</h3>
                                        <span
                                            className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                                            style={{ backgroundColor: championship.sportColor }}
                                        >
                                            {championship.sport}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm text-[#6B7280]">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4" />
                                            <span>
                                                {new Date(championship.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                {' - '}
                                                {new Date(championship.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4" />
                                            <span>{championship.venue}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Users className="w-4 h-4" />
                                            <span>{championship.totalTeams} Teams</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <span
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold capitalize"
                                        style={{
                                            backgroundColor: getStatusColor(championship.status).bg,
                                            color: getStatusColor(championship.status).text,
                                        }}
                                    >
                                        {getStatusIcon(championship.status)}
                                        {championship.status}
                                    </span>
                                    <div className="mt-2 text-sm text-[#6B7280]">
                                        Format: <span className="font-semibold text-[#1A1A1A]">{championship.format}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Progress Bar */}
                            <div className="absolute bottom-0 left-0 right-0 h-2 bg-white bg-opacity-50">
                                <div
                                    className="h-full transition-all"
                                    style={{
                                        width: `${(championship.matchesCompleted / championship.matchesTotal) * 100}%`,
                                        backgroundColor: championship.sportColor,
                                    }}
                                />
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-8">
                                    <div>
                                        <div className="text-sm text-[#6B7280] mb-1">Current Round</div>
                                        <div className="text-lg font-bold text-[#1A1A1A]">{championship.currentRound}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-[#6B7280] mb-1">Matches Progress</div>
                                        <div className="text-lg font-bold text-[#1A1A1A]">
                                            {championship.matchesCompleted}/{championship.matchesTotal}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-[#6B7280] mb-1">Completion</div>
                                        <div className="text-lg font-bold" style={{ color: championship.sportColor }}>
                                            {Math.round((championship.matchesCompleted / championship.matchesTotal) * 100)}%
                                        </div>
                                    </div>
                                </div>

                                <button className="px-4 py-2 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
                                    View Full Bracket
                                </button>
                            </div>

                            {/* Standings */}
                            <div>
                                <h4 className="text-sm font-semibold text-[#1A1A1A] mb-3">
                                    {championship.status === 'completed' ? 'Final Standings' : 'Current Standings'}
                                </h4>
                                <div className="bg-[#F7F8FA] rounded-lg overflow-hidden">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-[#E5E7EB]">
                                                {championship.status === 'completed' && (
                                                    <th className="text-left py-2 px-4 text-xs font-semibold text-[#6B7280]">POS</th>
                                                )}
                                                <th className="text-left py-2 px-4 text-xs font-semibold text-[#6B7280]">TEAM</th>
                                                <th className="text-left py-2 px-4 text-xs font-semibold text-[#6B7280]">WINS</th>
                                                <th className="text-left py-2 px-4 text-xs font-semibold text-[#6B7280]">LOSSES</th>
                                                <th className="text-left py-2 px-4 text-xs font-semibold text-[#6B7280]">POINTS</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {championship.teams.map((team, index) => (
                                                <tr key={index} className="border-b border-[#E5E7EB] last:border-0">
                                                    {championship.status === 'completed' && (
                                                        <td className="py-2 px-4">
                                                            {team.position === 1 ? (
                                                                <div className="w-6 h-6 bg-[#F59E0B] rounded-full flex items-center justify-center">
                                                                    <Trophy className="w-4 h-4 text-white" />
                                                                </div>
                                                            ) : (
                                                                <span className="text-sm font-semibold text-[#6B7280]">{team.position}</span>
                                                            )}
                                                        </td>
                                                    )}
                                                    <td className="py-2 px-4 text-sm font-semibold text-[#1A1A1A]">{team.name}</td>
                                                    <td className="py-2 px-4 text-sm text-[#10B981] font-semibold">{team.wins}</td>
                                                    <td className="py-2 px-4 text-sm text-[#EF4444] font-semibold">{team.losses}</td>
                                                    <td className="py-2 px-4 text-sm font-bold text-[#1A1A1A]">{team.points}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
