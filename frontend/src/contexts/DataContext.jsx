/**
 * Data Context - Manages sample data mode and custom data uploads
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import sampleData from '../data/sampleData';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  // Check localStorage for saved mode and data
  const [useSampleData, setUseSampleData] = useState(() => {
    const saved = localStorage.getItem('useSampleData');
    return saved ? JSON.parse(saved) : true; // Default to sample mode
  });

  const [customData, setCustomData] = useState(() => {
    const saved = localStorage.getItem('customData');
    return saved ? JSON.parse(saved) : null;
  });

  // Save to localStorage whenever mode changes
  useEffect(() => {
    localStorage.setItem('useSampleData', JSON.stringify(useSampleData));
  }, [useSampleData]);

  // Save custom data to localStorage
  useEffect(() => {
    if (customData) {
      localStorage.setItem('customData', JSON.stringify(customData));
    }
  }, [customData]);

  // Get current data source
  const getCurrentData = () => {
    if (useSampleData) {
      return customData || sampleData;
    }
    return null; // Use real API
  };

  // Toggle between sample and real data
  const toggleDataMode = (usesSample) => {
    setUseSampleData(usesSample);
  };

  // Upload custom data
  const uploadCustomData = (data) => {
    try {
      // Validate data structure
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid data format');
      }
      
      setCustomData(data);
      setUseSampleData(true);
      return { success: true, message: 'Custom data uploaded successfully' };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  // Reset to default sample data
  const resetToDefaultSampleData = () => {
    setCustomData(null);
    setUseSampleData(true);
    localStorage.removeItem('customData');
  };

  // Upload data from JSON file
  const uploadDataFromFile = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          const result = uploadCustomData(data);
          if (result.success) {
            resolve(result);
          } else {
            reject(new Error(result.message));
          }
        } catch (error) {
          reject(new Error('Invalid JSON file'));
        }
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };
      
      reader.readAsText(file);
    });
  };

  // Export current data
  const exportCurrentData = () => {
    const data = getCurrentData() || sampleData;
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `shiksha-setu-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const value = {
    useSampleData,
    customData,
    currentData: getCurrentData(),
    toggleDataMode,
    uploadCustomData,
    uploadDataFromFile,
    resetToDefaultSampleData,
    exportCurrentData,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export default DataContext;
