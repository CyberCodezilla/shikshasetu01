/**
 * Mock API Service - Uses sample data instead of real backend
 * This is used when sample data mode is enabled
 */

import sampleData, { simulateDelay, getById, filterData } from '../data/sampleData';

let currentData = { ...sampleData };

// Update current data (used when custom data is loaded)
export const setMockData = (data) => {
  currentData = data;
};

// Reset to original sample data
export const resetMockData = () => {
  currentData = { ...sampleData };
};

// ================== AUTHENTICATION ==================
export const mockAuth = {
  login: async (credentials) => {
    await simulateDelay(800);
    const user = currentData.users.find(
      u => u.email === credentials.email && u.password === credentials.password
    );
    
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    const { password, ...userWithoutPassword } = user;
    const token = 'mock-token-' + Date.now();
    
    return {
      user: userWithoutPassword,
      access_token: token,
      token,
      message: 'Login successful'
    };
  },

  logout: async () => {
    await simulateDelay(300);
    return { message: 'Logged out successfully' };
  },

  getCurrentUser: async () => {
    await simulateDelay(300);
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user;
  },

  getDashboardStats: async () => {
    await simulateDelay(500);
    return currentData.principalStats;
  }
};

// ================== ADMIN ==================
export const mockAdmin = {
  getOverview: async () => {
    await simulateDelay(600);
    return currentData.adminOverview;
  },

  listSchools: async (skip = 0, limit = 50) => {
    await simulateDelay(400);
    return currentData.schools.slice(skip, skip + limit);
  },

  listTeachers: async (skip = 0, limit = 50, schoolId = null) => {
    await simulateDelay(400);
    let teachers = currentData.teachers;
    if (schoolId) {
      teachers = teachers.filter(t => t.school_id === schoolId);
    }
    return teachers.slice(skip, skip + limit);
  },

  getSchoolDetails: async (schoolId) => {
    await simulateDelay(400);
    const school = getById('schools', schoolId);
    if (!school) throw new Error('School not found');
    
    const teachers = currentData.teachers.filter(t => t.school_id === schoolId);
    return {
      ...school,
      teachers_count: teachers.length,
      teachers: teachers
    };
  },

  getDistrictsByState: async (state) => {
    await simulateDelay(400);
    const stateData = currentData.states.find(s => s.name === state);
    if (!stateData) return [];
    
    return stateData.districts.map(district => {
      const schools = currentData.schools.filter(
        s => s.state === state && s.district === district
      );
      return {
        name: district,
        schools_count: schools.length,
        teachers_count: schools.reduce((sum, s) => sum + s.total_teachers, 0)
      };
    });
  },

  getSchoolsByDistrict: async (state, district) => {
    await simulateDelay(400);
    return currentData.schools.filter(
      s => s.state === state && s.district === district
    );
  },

  getSchoolStats: async (schoolId) => {
    await simulateDelay(400);
    const school = getById('schools', schoolId);
    if (!school) throw new Error('School not found');
    
    const teachers = currentData.teachers.filter(t => t.school_id === schoolId);
    const clusters = currentData.clusters.filter(c => 
      c.geographic_type === school.region_type
    );
    
    return {
      school,
      total_teachers: teachers.length,
      active_clusters: clusters.length,
      modules_assigned: currentData.modules.length,
      completion_rate: Math.floor(Math.random() * 30) + 60
    };
  }
};

// ================== SCHOOLS ==================
export const mockSchools = {
  getDashboard: async () => {
    await simulateDelay(500);
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const school = currentData.schools.find(s => s.id === user.school_id);
    
    if (!school) return currentData.principalStats;
    
    const teachers = currentData.teachers.filter(t => t.school_id === school.id);
    return {
      ...currentData.principalStats,
      total_teachers: teachers.length,
      school_name: school.name
    };
  },

  listTeachers: async (skip = 0, limit = 50) => {
    await simulateDelay(400);
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const teachers = currentData.teachers.filter(t => t.school_id === user.school_id);
    return teachers.slice(skip, skip + limit);
  },

  getTeacherDetails: async (teacherId) => {
    await simulateDelay(400);
    const teacher = getById('teachers', teacherId);
    if (!teacher) throw new Error('Teacher not found');
    return teacher;
  },

  listClusters: async (skip = 0, limit = 50, teacherId = null) => {
    await simulateDelay(400);
    return currentData.clusters.slice(skip, skip + limit);
  }
};

// ================== CLUSTERS ==================
export const mockClusters = {
  getAll: async (params = {}) => {
    await simulateDelay(400);
    return currentData.clusters;
  },

  getById: async (id) => {
    await simulateDelay(300);
    const cluster = getById('clusters', id);
    if (!cluster) throw new Error('Cluster not found');
    return cluster;
  },

  create: async (data) => {
    await simulateDelay(600);
    const newCluster = {
      id: 'cls-' + Date.now(),
      ...data,
      is_pinned: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    currentData.clusters.push(newCluster);
    return newCluster;
  },

  update: async (id, data) => {
    await simulateDelay(600);
    const index = currentData.clusters.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Cluster not found');
    
    currentData.clusters[index] = {
      ...currentData.clusters[index],
      ...data,
      updated_at: new Date().toISOString()
    };
    return currentData.clusters[index];
  },

  delete: async (id) => {
    await simulateDelay(500);
    const index = currentData.clusters.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Cluster not found');
    
    currentData.clusters.splice(index, 1);
    return { message: 'Cluster deleted successfully' };
  },

  togglePin: async (id) => {
    await simulateDelay(300);
    const cluster = currentData.clusters.find(c => c.id === id);
    if (!cluster) throw new Error('Cluster not found');
    
    cluster.is_pinned = !cluster.is_pinned;
    cluster.updated_at = new Date().toISOString();
    return cluster;
  }
};

// ================== MANUALS ==================
export const mockManuals = {
  getAll: async () => {
    await simulateDelay(400);
    return currentData.manuals;
  },

  getById: async (id) => {
    await simulateDelay(300);
    const manual = getById('manuals', id);
    if (!manual) throw new Error('Manual not found');
    return manual;
  },

  upload: async (formData) => {
    await simulateDelay(1500);
    const title = formData.get('title');
    const file = formData.get('file');
    
    const newManual = {
      id: 'man-' + Date.now(),
      title: title,
      file_path: '/manuals/' + file.name,
      file_size: file.size,
      status: 'pending',
      indexed: false,
      indexed_at: null,
      total_pages: Math.floor(Math.random() * 100) + 50,
      language: 'english',
      topics: [],
      is_pinned: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    currentData.manuals.push(newManual);
    return newManual;
  },

  index: async (id) => {
    await simulateDelay(2000);
    const manual = currentData.manuals.find(m => m.id === id);
    if (!manual) throw new Error('Manual not found');
    
    manual.status = 'indexed';
    manual.indexed = true;
    manual.indexed_at = new Date().toISOString();
    manual.topics = ['Sample Topic 1', 'Sample Topic 2'];
    manual.updated_at = new Date().toISOString();
    
    return manual;
  },

  delete: async (id) => {
    await simulateDelay(500);
    const index = currentData.manuals.findIndex(m => m.id === id);
    if (index === -1) throw new Error('Manual not found');
    
    currentData.manuals.splice(index, 1);
    return { message: 'Manual deleted successfully' };
  },

  togglePin: async (id) => {
    await simulateDelay(300);
    const manual = currentData.manuals.find(m => m.id === id);
    if (!manual) throw new Error('Manual not found');
    
    manual.is_pinned = !manual.is_pinned;
    manual.updated_at = new Date().toISOString();
    return manual;
  }
};

// ================== MODULES ==================
export const mockModules = {
  getAll: async (clusterId = null, manualId = null) => {
    await simulateDelay(400);
    let modules = currentData.modules;
    
    if (clusterId) {
      modules = modules.filter(m => m.cluster_id === clusterId);
    }
    if (manualId) {
      modules = modules.filter(m => m.manual_id === manualId);
    }
    
    return modules;
  },

  getById: async (id) => {
    await simulateDelay(300);
    const module = getById('modules', id);
    if (!module) throw new Error('Module not found');
    return module;
  },

  generate: async (data) => {
    await simulateDelay(3000); // Simulate AI generation time
    const cluster = getById('clusters', data.cluster_id);
    const manual = getById('manuals', data.manual_id);
    
    if (!cluster || !manual) {
      throw new Error('Cluster or Manual not found');
    }
    
    // Generate the specific content structure based on cluster context
    const clusterContext = `${cluster.geographic_type} ${cluster.infrastructure_level}`.toLowerCase();
    
    const challengeText = cluster.geographic_type === 'Urban' && cluster.infrastructure_level === 'High'
      ? 'In urban schools with high infrastructure, teachers often struggle to engage students in learning programming concepts, particularly SQL, due to the lack of relatable examples and hands-on activities. This challenge leads to disinterest and difficulty in grasping SQL fundamentals among students.'
      : cluster.geographic_type === 'Rural'
      ? `In rural schools with ${cluster.infrastructure_level.toLowerCase()} infrastructure, teachers face challenges in teaching SQL concepts due to limited access to computers and internet connectivity. Students may lack prior exposure to databases and programming.`
      : `In tribal belt areas with ${cluster.infrastructure_level.toLowerCase()} infrastructure, teachers encounter difficulties in teaching SQL due to language barriers, minimal technology access, and the need to connect technical concepts with local contexts and experiences.`;
    
    const activityTitle = cluster.geographic_type === 'Urban'
      ? '"Designing a School Database"'
      : cluster.geographic_type === 'Rural'
      ? '"Paper-Based Database Modeling"'
      : '"Community Data Collection Project"';
    
    const newModule = {
      id: 'mod-' + Date.now(),
      title: `SQL Introduction - ${cluster.name}`,
      cluster_id: data.cluster_id,
      cluster_name: cluster.name,
      manual_id: data.manual_id,
      manual_title: manual.title,
      content: `**1. Classroom Challenge**
${challengeText}

**2. Why This Matters**
Understanding SQL is crucial in today's data-driven world, as emphasized by the National Education Policy 2020, which highlights the importance of equipping students with skills in emerging technologies. Mastery of SQL enables students to manage, analyze, and interpret data effectively, contributing to their development as proficient users of technology and potentially leading to career opportunities in data science and related fields.

**3. Suggested Teaching Approach**
To teach SQL effectively in this cluster, teachers should adapt a structured approach that includes introducing the basics of DBMS (Database Management System) and SQL Server, explaining types of databases, and discussing database structure. They should also cover how tables are stored, types of SQL commands, and the importance of learning SQL. Utilizing real-world examples, such as managing a school's database or analyzing student performance data, can make the learning process more engaging and relevant.

**4. Low-Resource Activity**
Title: ${activityTitle}
- Step 1: Divide students into small groups and ask them to brainstorm what kind of information a school might want to store in a database (e.g., student records, attendance, grades).
- Step 2: Have each group design a simple database structure using paper and pencil, including tables for students, teachers, and classes.
- Step 3: Ask groups to decide on the types of SQL commands they would use to manipulate and analyze the data in their database design.
- Step 4: Encourage groups to present their designs and discuss as a class the similarities and differences in their approaches.

**5. Expected Student Response**
Successful learning is indicated when students can:
- Explain the basic concepts of SQL and its applications.
- Design a simple database structure relevant to a real-world scenario.
- Identify and describe the use of different types of SQL commands.
- Engage in discussions about the importance and practical applications of SQL in managing and analyzing data.

**6. Classroom Signals**
Teachers should watch for the following indicators to gauge the effectiveness of the approach:
- Active participation in group activities and discussions.
- Ability to relate SQL concepts to real-life scenarios.
- Correct use of SQL terminology and commands in presentations and discussions.
- Interest in exploring more advanced SQL topics and applications.

**7. Teacher Feedback Prompt**
After implementing this adapted teaching approach, reflect on the following question: "How can I further tailor the SQL curriculum to incorporate more local and relevant examples that resonate with my students' everyday experiences, thereby enhancing their engagement and understanding of SQL concepts?"`,
      language: data.target_language || cluster.primary_language,
      status: 'pending_review',
      created_at: new Date().toISOString(),
      approved_at: null,
      duration_minutes: 45
    };
    
    currentData.modules.push(newModule);
    return newModule;
  },

  approve: async (id) => {
    await simulateDelay(500);
    const module = currentData.modules.find(m => m.id === id);
    if (!module) throw new Error('Module not found');
    
    module.status = 'approved';
    module.approved_at = new Date().toISOString();
    return module;
  },

  addFeedback: async (id, feedback) => {
    await simulateDelay(500);
    const module = currentData.modules.find(m => m.id === id);
    if (!module) throw new Error('Module not found');
    
    if (!module.feedback) module.feedback = [];
    module.feedback.push({
      id: 'fb-' + Date.now(),
      ...feedback,
      created_at: new Date().toISOString()
    });
    
    return module;
  },

  delete: async (id) => {
    await simulateDelay(500);
    const index = currentData.modules.findIndex(m => m.id === id);
    if (index === -1) throw new Error('Module not found');
    
    currentData.modules.splice(index, 1);
    return { message: 'Module deleted successfully' };
  }
};

// ================== TRANSLATION ==================
export const mockTranslation = {
  translate: async (data) => {
    await simulateDelay(2000);
    return {
      translated_text: `[Translated to ${data.target_language}]: ${data.text}`,
      source_language: data.source_language,
      target_language: data.target_language,
      confidence: 0.95
    };
  },

  translateBatch: async (data) => {
    await simulateDelay(3000);
    return data.texts.map(text => ({
      original: text,
      translated: `[Translated to ${data.target_language}]: ${text}`,
      confidence: 0.95
    }));
  }
};

export default {
  auth: mockAuth,
  admin: mockAdmin,
  schools: mockSchools,
  clusters: mockClusters,
  manuals: mockManuals,
  modules: mockModules,
  translation: mockTranslation,
  setMockData,
  resetMockData
};
