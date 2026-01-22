/**
 * Data Settings Component
 * Allows users to:
 * - Toggle between sample data and real backend
 * - Upload custom data JSON files
 * - Export current data
 * - Reset to default sample data
 */

import React, { useState, useRef } from 'react';
import { Database, Upload, Download, RefreshCw, Server, HardDrive, CheckCircle, AlertCircle, X } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import toast from 'react-hot-toast';
import { Modal } from '../ui/SharedComponents';

export default function DataSettings({ onClose }) {
  const {
    useSampleData,
    customData,
    toggleDataMode,
    uploadDataFromFile,
    resetToDefaultSampleData,
    exportCurrentData,
  } = useData();

  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.json')) {
      toast.error('Please select a JSON file');
      return;
    }

    setUploading(true);
    try {
      await uploadDataFromFile(file);
      toast.success('Custom data uploaded successfully! The app will now use your data.');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      toast.error(error.message || 'Failed to upload data');
    } finally {
      setUploading(false);
    }
  };

  const handleToggleMode = (usesSample) => {
    toggleDataMode(usesSample);
    if (usesSample) {
      toast.success('Switched to Sample Data mode');
    } else {
      toast.success('Switched to Real Backend mode');
      // Reload page to clear any cached data
      setTimeout(() => window.location.reload(), 500);
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset to default sample data? This will clear any custom data you uploaded.')) {
      resetToDefaultSampleData();
      toast.success('Reset to default sample data');
    }
  };

  const handleExport = () => {
    exportCurrentData();
    toast.success('Data exported successfully');
  };

  return (
    <Modal 
      isOpen={true} 
      onClose={onClose}
      title="Data Settings"
      size="lg"
    >
      <div className="space-y-6">
        {/* Data Mode Selection */}
        <div>
          <h3 className="text-lg font-semibold text-ink-800 mb-4">Data Source</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Sample Data Mode */}
            <button
              onClick={() => handleToggleMode(true)}
              className={`p-6 border-2 rounded-xl text-left transition-all ${
                useSampleData
                  ? 'border-setu-500 bg-setu-50 shadow-md'
                  : 'border-paper-200 hover:border-paper-300 bg-white'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-lg ${useSampleData ? 'bg-setu-100' : 'bg-paper-100'}`}>
                  <HardDrive className={`w-6 h-6 ${useSampleData ? 'text-setu-600' : 'text-ink-400'}`} />
                </div>
                {useSampleData && (
                  <CheckCircle className="w-5 h-5 text-setu-600" />
                )}
              </div>
              <h4 className="font-semibold text-ink-800 mb-1">Sample Data</h4>
              <p className="text-sm text-ink-600">
                Use built-in sample data. Perfect for demos and testing without a backend.
              </p>
              {customData && useSampleData && (
                <div className="mt-2 flex items-center gap-1 text-xs text-amber-600">
                  <AlertCircle className="w-3 h-3" />
                  <span>Using custom uploaded data</span>
                </div>
              )}
            </button>

            {/* Real Backend Mode */}
            <button
              onClick={() => handleToggleMode(false)}
              className={`p-6 border-2 rounded-xl text-left transition-all ${
                !useSampleData
                  ? 'border-setu-500 bg-setu-50 shadow-md'
                  : 'border-paper-200 hover:border-paper-300 bg-white'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-lg ${!useSampleData ? 'bg-setu-100' : 'bg-paper-100'}`}>
                  <Server className={`w-6 h-6 ${!useSampleData ? 'text-setu-600' : 'text-ink-400'}`} />
                </div>
                {!useSampleData && (
                  <CheckCircle className="w-5 h-5 text-setu-600" />
                )}
              </div>
              <h4 className="font-semibold text-ink-800 mb-1">Real Backend</h4>
              <p className="text-sm text-ink-600">
                Connect to the real backend API at localhost:8000.
              </p>
            </button>
          </div>
        </div>

        {/* Sample Data Actions */}
        {useSampleData && (
          <div>
            <h3 className="text-lg font-semibold text-ink-800 mb-4">Sample Data Actions</h3>
            <div className="space-y-3">
              {/* Upload Custom Data */}
              <div className="p-4 border border-paper-200 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-ink-800 flex items-center gap-2">
                      <Upload className="w-4 h-4" />
                      Upload Custom Data
                    </h4>
                    <p className="text-sm text-ink-600 mt-1">
                      Upload your own data structure as a JSON file
                    </p>
                  </div>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="data-upload"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="mt-3 btn-secondary flex items-center gap-2 w-full justify-center"
                >
                  {uploading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-setu-600 border-t-transparent"></div>
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      Choose JSON File
                    </>
                  )}
                </button>
              </div>

              {/* Export Data */}
              <div className="p-4 border border-paper-200 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-ink-800 flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Export Current Data
                    </h4>
                    <p className="text-sm text-ink-600 mt-1">
                      Download the current data as a JSON file
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleExport}
                  className="mt-3 btn-secondary flex items-center gap-2 w-full justify-center"
                >
                  <Download className="w-4 h-4" />
                  Export JSON
                </button>
              </div>

              {/* Reset to Default */}
              {customData && (
                <div className="p-4 border border-amber-200 bg-amber-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-amber-800 flex items-center gap-2">
                        <RefreshCw className="w-4 h-4" />
                        Reset to Default Sample Data
                      </h4>
                      <p className="text-sm text-amber-700 mt-1">
                        Clear custom data and restore original sample data
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleReset}
                    className="mt-3 px-4 py-2 bg-white border border-amber-300 text-amber-700 hover:bg-amber-50 rounded-lg transition-colors flex items-center gap-2 w-full justify-center"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Reset to Default
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Info Box */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start gap-3">
            <Database className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-semibold mb-1">About Data Modes</p>
              <ul className="space-y-1 text-blue-700">
                <li>• <strong>Sample Data:</strong> Works offline, perfect for demos and testing</li>
                <li>• <strong>Real Backend:</strong> Requires backend server running on port 8000</li>
                <li>• <strong>Custom Data:</strong> Upload your own JSON data structure</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="btn-primary"
          >
            Done
          </button>
        </div>
      </div>
    </Modal>
  );
}
