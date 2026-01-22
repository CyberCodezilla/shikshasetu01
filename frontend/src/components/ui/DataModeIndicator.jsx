/**
 * Data Mode Indicator
 * Shows which data mode is currently active
 */

import React from 'react';
import { HardDrive, Server, AlertCircle } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

export default function DataModeIndicator() {
  const { useSampleData, customData } = useData();

  if (!useSampleData) return null;

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-40 px-4 py-2 bg-amber-100 border border-amber-300 rounded-lg shadow-md flex items-center gap-2 text-sm">
      <HardDrive className="w-4 h-4 text-amber-700" />
      <span className="text-amber-800 font-medium">
        Sample Data Mode
        {customData && <span className="text-amber-600 ml-1">(Custom)</span>}
      </span>
    </div>
  );
}
