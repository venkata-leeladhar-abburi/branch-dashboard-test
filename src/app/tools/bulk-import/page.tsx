'use client';

import { useState } from 'react';
import { Upload, Download, FileSpreadsheet, AlertCircle, CheckCircle, X, RefreshCw } from 'lucide-react';

const importHistory = [
    {
        id: 1,
        filename: 'registrations_november_2025.csv',
        importDate: '2025-11-05T14:30:00',
        records: 145,
        successful: 142,
        failed: 3,
        status: 'completed',
    },
    {
        id: 2,
        filename: 'bulk_registration_workshop.xlsx',
        importDate: '2025-11-03T10:15:00',
        records: 89,
        successful: 89,
        failed: 0,
        status: 'completed',
    },
    {
        id: 3,
        filename: 'hackathon_participants.csv',
        importDate: '2025-11-01T16:45:00',
        records: 200,
        successful: 195,
        failed: 5,
        status: 'completed',
    },
];

export default function BulkImportExportPage() {
    const [activeTab, setActiveTab] = useState<'import' | 'export'>('import');
    const [uploadedFile, setUploadedFile] = useState<any>(null);
    const [importing, setImporting] = useState(false);
    const [importProgress, setImportProgress] = useState(0);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setUploadedFile({
                name: file.name,
                size: (file.size / 1024).toFixed(2) + ' KB',
                type: file.type,
            });
        }
    };

    const handleImport = () => {
        setImporting(true);
        setImportProgress(0);

        // Simulate import progress
        const interval = setInterval(() => {
            setImportProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setImporting(false);
                    return 100;
                }
                return prev + 10;
            });
        }, 300);
    };

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3">
                    <span>Dashboard</span>
                    <span>›</span>
                    <span>Registrations</span>
                    <span>›</span>
                    <span className="text-[#1A1A1A] font-medium">Bulk Import/Export</span>
                </div>

                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-[28px] font-semibold text-[#1A1A1A] mb-2">Bulk Import/Export</h1>
                        <p className="text-sm text-[#6B7280]">Import or export registration data in bulk</p>
                    </div>
                </div>

                {/* Tab Navigation */}
                <div className="flex gap-2 border-b border-[#E5E7EB]">
                    <button
                        onClick={() => setActiveTab('import')}
                        className={`px-6 py-3 text-sm font-medium transition-colors relative ${activeTab === 'import'
                                ? 'text-[#1A1A1A]'
                                : 'text-[#6B7280] hover:text-[#1A1A1A]'
                            }`}
                    >
                        Import Data
                        {activeTab === 'import' && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A1A1A]"></div>
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab('export')}
                        className={`px-6 py-3 text-sm font-medium transition-colors relative ${activeTab === 'export'
                                ? 'text-[#1A1A1A]'
                                : 'text-[#6B7280] hover:text-[#1A1A1A]'
                            }`}
                    >
                        Export Data
                        {activeTab === 'export' && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A1A1A]"></div>
                        )}
                    </button>
                </div>
            </div>

            {/* Import Tab */}
            {activeTab === 'import' && (
                <div className="space-y-6">
                    {/* Instructions */}
                    <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-6">
                        <div className="flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-[#3B82F6] flex-shrink-0 mt-0.5" />
                            <div>
                                <h3 className="text-sm font-semibold text-[#1E40AF] mb-2">
                                    Import Guidelines
                                </h3>
                                <ul className="text-sm text-[#1E40AF] space-y-1 list-disc list-inside">
                                    <li>Supported formats: CSV, XLSX, XLS</li>
                                    <li>Maximum file size: 10MB</li>
                                    <li>Required columns: Student Name, Roll Number, Email, Phone, Event Name</li>
                                    <li>Duplicate entries will be skipped automatically</li>
                                    <li>Invalid data will be logged for review</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Download Template */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">
                            Step 1: Download Template
                        </h3>
                        <p className="text-sm text-[#6B7280] mb-4">
                            Download our CSV template to ensure your data is formatted correctly
                        </p>
                        <div className="flex gap-3">
                            <button className="flex items-center gap-2 px-5 py-3 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                <Download className="w-5 h-5" />
                                Download CSV Template
                            </button>
                            <button className="flex items-center gap-2 px-5 py-3 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                <Download className="w-5 h-5" />
                                Download Excel Template
                            </button>
                        </div>
                    </div>

                    {/* Upload File */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">
                            Step 2: Upload File
                        </h3>

                        {!uploadedFile ? (
                            <label className="block">
                                <div className="border-2 border-dashed border-[#E5E7EB] rounded-xl p-12 text-center hover:border-[#1A1A1A] transition-colors cursor-pointer">
                                    <div className="flex flex-col items-center">
                                        <div className="w-16 h-16 bg-[#F7F8FA] rounded-full flex items-center justify-center mb-4">
                                            <Upload className="w-8 h-8 text-[#6B7280]" />
                                        </div>
                                        <h4 className="text-base font-semibold text-[#1A1A1A] mb-2">
                                            Drag and drop or click to browse
                                        </h4>
                                        <p className="text-sm text-[#6B7280] mb-4">
                                            CSV, XLSX, XLS • Max 10MB
                                        </p>
                                        <button className="px-5 py-2.5 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
                                            Browse Files
                                        </button>
                                    </div>
                                </div>
                                <input
                                    type="file"
                                    accept=".csv,.xlsx,.xls"
                                    onChange={handleFileUpload}
                                    className="hidden"
                                />
                            </label>
                        ) : (
                            <div className="border border-[#E5E7EB] rounded-xl p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-[#10B981] bg-opacity-10 rounded-lg flex items-center justify-center">
                                            <FileSpreadsheet className="w-6 h-6 text-[#10B981]" />
                                        </div>
                                        <div>
                                            <div className="font-medium text-[#1A1A1A]">{uploadedFile.name}</div>
                                            <div className="text-sm text-[#6B7280]">{uploadedFile.size}</div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setUploadedFile(null)}
                                        className="p-2 hover:bg-[#FEE2E2] rounded-lg transition-colors"
                                    >
                                        <X className="w-5 h-5 text-[#EF4444]" />
                                    </button>
                                </div>

                                {importing && (
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm text-[#6B7280]">Importing...</span>
                                            <span className="text-sm font-semibold text-[#1A1A1A]">{importProgress}%</span>
                                        </div>
                                        <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-[#10B981] rounded-full transition-all duration-300"
                                                style={{ width: `${importProgress}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                )}

                                {!importing && importProgress === 0 && (
                                    <button
                                        onClick={handleImport}
                                        className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-[#10B981] text-white rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors"
                                    >
                                        <Upload className="w-5 h-5" />
                                        Start Import
                                    </button>
                                )}

                                {importProgress === 100 && (
                                    <div className="flex items-center gap-2 px-4 py-3 bg-[#D1FAE5] rounded-lg">
                                        <CheckCircle className="w-5 h-5 text-[#10B981]" />
                                        <span className="text-sm font-medium text-[#065F46]">
                                            Import completed successfully!
                                        </span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Import History */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB]">
                        <div className="px-6 py-4 border-b border-[#E5E7EB]">
                            <h3 className="text-lg font-semibold text-[#1A1A1A]">Import History</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-[#E5E7EB] bg-[#F7F8FA]">
                                        <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                            FILENAME
                                        </th>
                                        <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                            IMPORT DATE
                                        </th>
                                        <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                            TOTAL RECORDS
                                        </th>
                                        <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                            SUCCESSFUL
                                        </th>
                                        <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                            FAILED
                                        </th>
                                        <th className="text-left py-3 px-6 text-xs font-semibold text-[#6B7280] tracking-wide">
                                            STATUS
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {importHistory.map((item) => (
                                        <tr
                                            key={item.id}
                                            className="border-b border-[#E5E7EB] hover:bg-[#F7F8FA] transition-colors"
                                        >
                                            <td className="py-4 px-6">
                                                <div className="flex items-center gap-2">
                                                    <FileSpreadsheet className="w-4 h-4 text-[#6B7280]" />
                                                    <span className="text-sm font-medium text-[#1A1A1A]">
                                                        {item.filename}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6 text-sm text-[#6B7280]">
                                                {new Date(item.importDate).toLocaleString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                })}
                                            </td>
                                            <td className="py-4 px-6 text-sm font-semibold text-[#1A1A1A]">
                                                {item.records}
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className="text-sm font-semibold text-[#10B981]">
                                                    {item.successful}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className="text-sm font-semibold text-[#EF4444]">
                                                    {item.failed}
                                                </span>
                                            </td>
                                            <td className="py-4 px-6">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#D1FAE5] text-[#065F46] rounded-full text-xs font-semibold">
                                                    <CheckCircle className="w-3 h-3" />
                                                    Completed
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {/* Export Tab */}
            {activeTab === 'export' && (
                <div className="space-y-6">
                    {/* Export Options */}
                    <div className="bg-white rounded-xl border border-[#E5E7EB] p-6">
                        <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Export Settings</h3>

                        <div className="grid grid-cols-2 gap-6">
                            {/* Data Range */}
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Date Range
                                </label>
                                <select className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]">
                                    <option>All Time</option>
                                    <option>Last 7 Days</option>
                                    <option>Last 30 Days</option>
                                    <option>Last 3 Months</option>
                                    <option>Custom Range</option>
                                </select>
                            </div>

                            {/* Event Filter */}
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Event
                                </label>
                                <select className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]">
                                    <option>All Events</option>
                                    <option>AI/ML Workshop</option>
                                    <option>Hackathon 2025</option>
                                    <option>Tech Quiz</option>
                                </select>
                            </div>

                            {/* Status Filter */}
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    Registration Status
                                </label>
                                <select className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]">
                                    <option>All Statuses</option>
                                    <option>Confirmed Only</option>
                                    <option>Pending Only</option>
                                    <option>Waitlisted Only</option>
                                </select>
                            </div>

                            {/* File Format */}
                            <div>
                                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                                    File Format
                                </label>
                                <select className="w-full px-4 py-3 bg-white border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]">
                                    <option>CSV (.csv)</option>
                                    <option>Excel (.xlsx)</option>
                                    <option>PDF (.pdf)</option>
                                    <option>JSON (.json)</option>
                                </select>
                            </div>
                        </div>

                        {/* Include Fields */}
                        <div className="mt-6">
                            <label className="block text-sm font-medium text-[#1A1A1A] mb-3">
                                Include Fields
                            </label>
                            <div className="grid grid-cols-3 gap-3">
                                {[
                                    'Student Name',
                                    'Roll Number',
                                    'Email',
                                    'Phone',
                                    'Branch',
                                    'Year',
                                    'Event Name',
                                    'Registration Date',
                                    'Status',
                                    'Payment Amount',
                                    'Attendance',
                                    'Certificate Status',
                                ].map((field) => (
                                    <label key={field} className="flex items-center gap-2 p-3 border border-[#E5E7EB] rounded-lg cursor-pointer hover:bg-[#F7F8FA] transition-colors">
                                        <input
                                            type="checkbox"
                                            defaultChecked
                                            className="w-4 h-4 rounded border-[#E5E7EB]"
                                        />
                                        <span className="text-sm text-[#1A1A1A]">{field}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Export Button */}
                        <div className="mt-6 flex gap-3">
                            <button className="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-[#1A1A1A] text-white rounded-lg text-sm font-medium hover:bg-[#2D2D2D] transition-colors">
                                <Download className="w-5 h-5" />
                                Export Registrations
                            </button>
                            <button className="px-5 py-3 bg-[#F7F8FA] hover:bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg text-sm font-medium text-[#1A1A1A] transition-colors">
                                Preview Data
                            </button>
                        </div>
                    </div>

                    {/* Quick Export Templates */}
                    <div className="grid grid-cols-3 gap-6">
                        {[
                            {
                                title: 'All Confirmed Registrations',
                                description: 'Export all confirmed registrations with full details',
                                count: '2,847 records',
                            },
                            {
                                title: 'Attendance Report',
                                description: 'Export attendance data for completed events',
                                count: '1,245 records',
                            },
                            {
                                title: 'Payment Summary',
                                description: 'Export payment information for paid events',
                                count: '892 records',
                            },
                        ].map((template) => (
                            <div
                                key={template.title}
                                className="bg-white rounded-xl border border-[#E5E7EB] p-6 hover:shadow-md transition-all cursor-pointer"
                            >
                                <h4 className="text-base font-semibold text-[#1A1A1A] mb-2">
                                    {template.title}
                                </h4>
                                <p className="text-sm text-[#6B7280] mb-4">{template.description}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-[#6B7280]">{template.count}</span>
                                    <button className="flex items-center gap-2 px-3 py-1.5 bg-[#F7F8FA] hover:bg-[#F3F4F6] rounded-lg text-xs font-medium text-[#1A1A1A] transition-colors">
                                        <Download className="w-4 h-4" />
                                        Export
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
