# 🎯 Quick Start Guide - Sample Data Mode

## Step 1: Access Your Application
Your frontend is running at: **http://localhost:3001/**

## Step 2: Enable Sample Data Mode

### Look for the Database Icon 🗄️
- Located in the **bottom-right corner** (floating button)
- Click it to open Data Settings

### Select Sample Data Mode
1. Click the **"Sample Data"** card on the left
2. You'll see a checkmark ✓ when it's active
3. An amber banner appears at the top saying "Sample Data Mode"

## Step 3: Login with Sample Credentials

### As Administrator:
```
Email: admin@shiksha-setu.gov.in
Password: admin123
```

### As Principal:
```
Email: principal@kvmumbai.edu.in
Password: principal123
```

## Step 4: Explore the Data

### Admin View:
- 📊 Dashboard with 5 schools, 150 teachers
- 🗺️ Geographic drill-down by state/district
- 📈 Overview statistics and charts

### Principal View:
- 👥 Teacher management for your school
- 📚 Training modules and clusters
- 📊 Completion tracking

## What You Can Do

### ✅ View Sample Data
- All pages now show realistic sample data
- Schools, teachers, clusters, manuals, modules
- Fully interactive - browse, search, filter

### ✅ Create & Edit
- Add new clusters
- Upload manuals (simulated)
- Generate training modules (simulated AI)
- All changes persist during session

### ✅ Filter & Search
- Filter schools by state/district
- Search teachers by name
- Filter modules by cluster/manual
- Only see relevant data

### ✅ Upload Your Own Data
1. Click database icon
2. Click "Choose JSON File"
3. Select your custom data JSON
4. Instantly see your data in the app!

### ✅ Export Data
1. Click database icon
2. Click "Export JSON"
3. Download current data
4. Modify and re-upload

## Visual Indicators

### Amber Banner (Top Center)
```
🗄️ Sample Data Mode (Custom)
```
Shows you're in sample mode. "(Custom)" appears if you uploaded your own data.

### Database Button (Bottom Right)
```
🗄️ [Floating Button]
```
Always accessible for quick settings access.

## Sample Data Highlights

### 🏫 Schools (5)
- Urban high-infrastructure schools
- Rural medium-infrastructure schools  
- Tribal belt low-infrastructure schools
- Across Maharashtra, Karnataka, Tamil Nadu, Gujarat

### 👨‍🏫 Teachers (6)
- Different experience levels (5-20 years)
- Various subjects (Math, Science, Languages)
- Multiple preferred languages (Hindi, English, Marathi, Tamil)

### 👥 Clusters (3)
- Urban High Infrastructure Teachers
- Rural Medium Infrastructure Group
- Tribal Belt Low Infrastructure

### 📚 Manuals (4)
- NEP 2020 Implementation Guide
- Classroom Management Strategies
- शिक्षण पद्धति (Hindi teaching methods)
- Digital Learning Tools

### 📖 Modules (3)
- Introduction to NEP 2020 for Urban Teachers
- Classroom Management in Rural Settings
- Basic Teaching Methods for Tribal Areas

## Example Use Cases

### 🎭 Demo to Stakeholders
- Enable sample mode
- Login as admin
- Show geographic distribution
- Demonstrate module generation

### 📊 Test Filtering
- Login as admin
- Click on Maharashtra state
- Drill down to Mumbai district
- View specific school details

### 📚 Content Creation
- Login as principal
- Go to Clusters page
- Create a new cluster
- Generate training module

### 📤 Data Upload
- Prepare your data JSON
- Upload via Data Settings
- Login and see your data
- Export for backup

## Switching Between Modes

### Sample → Real Backend
1. Click database icon
2. Select "Real Backend"
3. Make sure backend is running on port 8000
4. Page refreshes automatically

### Real Backend → Sample
1. Click database icon
2. Select "Sample Data"
3. Immediately switch to sample data
4. No backend needed

## Tips & Tricks

💡 **Tip 1**: Use sample mode for demos without internet
💡 **Tip 2**: Export data before switching modes
💡 **Tip 3**: Create data template from export
💡 **Tip 4**: Test features without affecting real data
💡 **Tip 5**: Reset to default if something breaks

## Keyboard Shortcuts (Coming Soon)
- `Ctrl/Cmd + K`: Open Data Settings
- `Ctrl/Cmd + E`: Export Data
- `Ctrl/Cmd + R`: Reset to Default

## Need Help?

📖 **Full Documentation**: See `SAMPLE_DATA_GUIDE.md`  
📝 **Data Template**: See `public/sample-data-template.json`  
📋 **Implementation Details**: See `SAMPLE_DATA_IMPLEMENTATION.md`

## Common Questions

**Q: Is my data saved?**  
A: Yes! In sample mode, data is saved in browser localStorage.

**Q: Can I use my own data?**  
A: Absolutely! Upload a JSON file via Data Settings.

**Q: Do I need the backend running?**  
A: Not in sample mode! It works completely offline.

**Q: Can I switch back to real backend?**  
A: Yes! Toggle anytime via Data Settings.

**Q: What happens to my custom data?**  
A: It's stored locally until you reset or clear browser data.

---

## 🚀 You're All Set!

Open **http://localhost:3001/** and start exploring with sample data!

The database icon 🗄️ is your friend - click it anytime to manage your data settings.
