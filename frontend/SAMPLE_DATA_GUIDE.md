# Sample Data Mode - User Guide

## Overview

Shiksha-Setu now supports **Sample Data Mode**, allowing you to use the application with pre-loaded sample data or your own custom data without needing a backend server running.

## Features

✨ **Sample Data Mode** - Use built-in sample data for demos and testing  
🔄 **Real Backend Mode** - Connect to the actual backend API  
📤 **Upload Custom Data** - Load your own data from JSON files  
📥 **Export Data** - Download current data as JSON  
🔄 **Reset** - Restore default sample data

## How to Use

### 1. Accessing Data Settings

Click the **Database icon** (floating button) in the bottom-right corner of the application.

### 2. Switching Modes

**Sample Data Mode:**
- Perfect for demonstrations and testing
- Works completely offline
- No backend server required
- Includes realistic sample data for all features

**Real Backend Mode:**
- Connects to backend at `http://localhost:8000`
- Requires backend server to be running
- Persists data to database

### 3. Uploading Custom Data

1. Click "Choose JSON File" in the Data Settings
2. Select a JSON file with your custom data
3. The app will immediately start using your data
4. All changes are saved in browser localStorage

### 4. Creating Custom Data

Use the template at `public/sample-data-template.json` as a starting point:

```json
{
  "schools": [...],
  "teachers": [...],
  "clusters": [...],
  "manuals": [...],
  "modules": [...],
  "adminOverview": {...},
  "principalStats": {...},
  "users": [...]
}
```

**Required Fields:**
- Each collection (schools, teachers, etc.) is an array
- Each item must have a unique `id` field
- Foreign keys must reference existing IDs (e.g., `school_id` in teachers)

### 5. Exporting Data

1. Open Data Settings
2. Click "Export JSON"
3. A file will be downloaded with all current data
4. You can modify this file and re-upload it

### 6. Resetting to Default

If you've uploaded custom data and want to go back to the original sample data:

1. Open Data Settings
2. Click "Reset to Default"
3. Confirm the action

## Sample Data Included

The default sample data includes:

- **4 States** with multiple districts each
- **5 Schools** across different regions
- **6 Teachers** with varied experience and subjects
- **3 Clusters** (teacher groups)
- **4 Training Manuals** (including Hindi content)
- **3 Training Modules** (AI-generated)
- **3 Users** (admin, 2 principals)

## Login Credentials (Sample Mode)

### Admin User
- Email: `admin@shiksha-setu.gov.in`
- Password: `admin123`

### Principal Users
- Email: `principal@kvmumbai.edu.in`
- Password: `principal123`

OR

- Email: `principal@ghspune.edu.in`
- Password: `principal123`

## Data Structure

### Schools
```json
{
  "id": "sch-1",
  "name": "School Name",
  "state": "State Name",
  "district": "District Name",
  "region_type": "Urban",
  "total_teachers": 30,
  "infrastructure_level": "High",
  "principal_name": "Principal Name",
  "principal_email": "principal@school.edu",
  "grade_range": "1-12"
}
```

### Teachers
```json
{
  "id": "tch-1",
  "name": "Teacher Name",
  "email": "teacher@school.edu",
  "school_id": "sch-1",
  "subjects": ["Math", "Science"],
  "grade_level": "6-8",
  "experience_years": 5,
  "preferred_language": "Hindi"
}
```

### Clusters
```json
{
  "id": "cls-1",
  "name": "Cluster Name",
  "geographic_type": "Urban",
  "primary_language": "Hindi",
  "infrastructure_level": "High",
  "specific_challenges": "Challenges...",
  "is_pinned": false
}
```

## Tips

1. **Keep IDs Unique**: Ensure all IDs are unique within their collection
2. **Maintain References**: Foreign keys should point to valid IDs
3. **Use ISO Dates**: All timestamps should be in ISO 8601 format
4. **Validate JSON**: Use a JSON validator before uploading
5. **Backup**: Export your data before major changes

## Troubleshooting

**Data not loading?**
- Check browser console for errors
- Validate your JSON file structure
- Ensure all required fields are present

**Reset not working?**
- Clear browser localStorage manually
- Refresh the page
- Try toggling between modes

**Custom data disappeared?**
- Check if sample mode is enabled
- Data is stored in browser localStorage
- Clear cache may remove data

## API Compatibility

When in Sample Data Mode, all API calls are intercepted and handled by the mock API service. The mock API simulates:

- Network delays (300-3000ms)
- Success/error responses
- Data persistence (in memory)
- CRUD operations

## Development

The sample data system consists of:

1. **Sample Data** (`src/data/sampleData.js`) - Default data
2. **Mock API** (`src/services/mockApi.js`) - Simulated backend
3. **Data Context** (`src/contexts/DataContext.jsx`) - State management
4. **API Wrapper** (`src/services/api.js`) - Mode switching
5. **Data Settings UI** (`src/components/ui/DataSettings.jsx`) - User interface

## Contributing

To add new sample data:

1. Update `src/data/sampleData.js`
2. Add corresponding mock API methods in `src/services/mockApi.js`
3. Update the template file
4. Test with both sample and real modes

---

**Note**: Sample data is stored in browser localStorage and will persist between sessions unless cleared manually or reset.
