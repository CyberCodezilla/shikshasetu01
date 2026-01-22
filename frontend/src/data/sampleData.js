/**
 * Sample Data for Shiksha-Setu
 * Use this when running in sample mode (no backend required)
 */

export const sampleData = {
  // States and Districts
  states: [
    {
      name: 'Maharashtra',
      districts: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane']
    },
    {
      name: 'Karnataka',
      districts: ['Bangalore', 'Mysore', 'Hubli', 'Mangalore', 'Belgaum']
    },
    {
      name: 'Tamil Nadu',
      districts: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem']
    },
    {
      name: 'Gujarat',
      districts: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar']
    }
  ],

  // Schools
  schools: [
    {
      id: 'sch-1',
      name: 'Kendriya Vidyalaya Mumbai',
      state: 'Maharashtra',
      district: 'Mumbai',
      region_type: 'Urban',
      total_teachers: 45,
      infrastructure_level: 'High',
      principal_name: 'Dr. Rajesh Kumar',
      principal_email: 'principal@kvmumbai.edu.in',
      grade_range: '1-12',
      created_at: '2024-01-15T10:30:00Z'
    },
    {
      id: 'sch-2',
      name: 'Government High School Pune',
      state: 'Maharashtra',
      district: 'Pune',
      region_type: 'Semi-Urban',
      total_teachers: 28,
      infrastructure_level: 'Medium',
      principal_name: 'Mrs. Anita Deshmukh',
      principal_email: 'principal@ghspune.edu.in',
      grade_range: '6-10',
      created_at: '2024-01-20T09:15:00Z'
    },
    {
      id: 'sch-3',
      name: 'Tribal Welfare School Nashik',
      state: 'Maharashtra',
      district: 'Nashik',
      region_type: 'Tribal Belt',
      total_teachers: 18,
      infrastructure_level: 'Low',
      principal_name: 'Mr. Vikram Patil',
      principal_email: 'principal@twsnashik.edu.in',
      grade_range: '1-8',
      created_at: '2024-02-01T08:00:00Z'
    },
    {
      id: 'sch-4',
      name: 'St. Xavier\'s School Bangalore',
      state: 'Karnataka',
      district: 'Bangalore',
      region_type: 'Urban',
      total_teachers: 52,
      infrastructure_level: 'High',
      principal_name: 'Fr. Thomas D\'Souza',
      principal_email: 'principal@stxaviers.edu.in',
      grade_range: '1-12',
      created_at: '2024-01-10T11:00:00Z'
    },
    {
      id: 'sch-5',
      name: 'Government School Chennai',
      state: 'Tamil Nadu',
      district: 'Chennai',
      region_type: 'Urban',
      total_teachers: 35,
      infrastructure_level: 'Medium',
      principal_name: 'Dr. Lakshmi Narayanan',
      principal_email: 'principal@gschennai.edu.in',
      grade_range: '1-10',
      created_at: '2024-01-25T10:00:00Z'
    }
  ],

  // Teachers
  teachers: [
    {
      id: 'tch-1',
      name: 'Priya Sharma',
      email: 'priya.sharma@school.edu',
      school_id: 'sch-1',
      school_name: 'Kendriya Vidyalaya Mumbai',
      subjects: ['Mathematics', 'Science'],
      grade_level: '6-8',
      experience_years: 8,
      preferred_language: 'Hindi',
      created_at: '2024-01-15T10:30:00Z'
    },
    {
      id: 'tch-2',
      name: 'Rahul Verma',
      email: 'rahul.verma@school.edu',
      school_id: 'sch-1',
      school_name: 'Kendriya Vidyalaya Mumbai',
      subjects: ['English', 'Social Studies'],
      grade_level: '9-12',
      experience_years: 12,
      preferred_language: 'English',
      created_at: '2024-01-16T09:00:00Z'
    },
    {
      id: 'tch-3',
      name: 'Anjali Deshmukh',
      email: 'anjali.d@school.edu',
      school_id: 'sch-2',
      school_name: 'Government High School Pune',
      subjects: ['Science', 'Mathematics'],
      grade_level: '6-10',
      experience_years: 5,
      preferred_language: 'Marathi',
      created_at: '2024-01-20T10:00:00Z'
    },
    {
      id: 'tch-4',
      name: 'Suresh Patil',
      email: 'suresh.p@school.edu',
      school_id: 'sch-3',
      school_name: 'Tribal Welfare School Nashik',
      subjects: ['Hindi', 'Social Studies'],
      grade_level: '1-8',
      experience_years: 15,
      preferred_language: 'Hindi',
      created_at: '2024-02-01T08:30:00Z'
    },
    {
      id: 'tch-5',
      name: 'Divya Iyer',
      email: 'divya.iyer@school.edu',
      school_id: 'sch-4',
      school_name: 'St. Xavier\'s School Bangalore',
      subjects: ['English', 'Computer Science'],
      grade_level: '9-12',
      experience_years: 10,
      preferred_language: 'English',
      created_at: '2024-01-10T11:30:00Z'
    },
    {
      id: 'tch-6',
      name: 'Rajesh Kumar',
      email: 'rajesh.k@school.edu',
      school_id: 'sch-5',
      school_name: 'Government School Chennai',
      subjects: ['Tamil', 'Social Studies'],
      grade_level: '1-5',
      experience_years: 20,
      preferred_language: 'Tamil',
      created_at: '2024-01-25T10:30:00Z'
    }
  ],

  // Clusters (Teacher groups based on context)
  clusters: [
    {
      id: 'cls-1',
      name: 'Urban High Infrastructure Teachers',
      geographic_type: 'Urban',
      primary_language: 'Hindi',
      infrastructure_level: 'High',
      total_teachers: 45,
      specific_challenges: 'Large class sizes, diverse student backgrounds',
      additional_notes: 'Focus on technology integration',
      is_pinned: true,
      created_at: '2024-01-15T10:00:00Z',
      updated_at: '2024-01-15T10:00:00Z'
    },
    {
      id: 'cls-2',
      name: 'Rural Medium Infrastructure Group',
      geographic_type: 'Rural',
      primary_language: 'Marathi',
      infrastructure_level: 'Medium',
      total_teachers: 28,
      specific_challenges: 'Limited digital resources, connectivity issues',
      additional_notes: 'Need offline training materials',
      is_pinned: false,
      created_at: '2024-01-20T09:00:00Z',
      updated_at: '2024-01-20T09:00:00Z'
    },
    {
      id: 'cls-3',
      name: 'Tribal Belt Low Infrastructure',
      geographic_type: 'Tribal Belt',
      primary_language: 'Hindi',
      infrastructure_level: 'Low',
      total_teachers: 18,
      specific_challenges: 'Language barriers, minimal infrastructure',
      additional_notes: 'Focus on basic pedagogy and local context',
      is_pinned: true,
      created_at: '2024-02-01T08:00:00Z',
      updated_at: '2024-02-01T08:00:00Z'
    }
  ],

  // Training Manuals
  manuals: [
    {
      id: 'man-1',
      title: '01_SQL_Introduction',
      file_path: '/manuals/01_SQL_Introduction.pdf',
      file_size: 2457600,
      status: 'indexed',
      indexed: true,
      indexed_at: '2024-01-15T12:00:00Z',
      total_pages: 24,
      language: 'english',
      topics: ['SQL', 'Database Management', 'DBMS', 'SQL Server', 'SQL Commands', 'Database Structure'],
      is_pinned: true,
      created_at: '2024-01-15T11:00:00Z',
      updated_at: '2024-01-15T12:00:00Z'
    }
  ],

  // Training Modules (AI-Generated)
  modules: [
    {
      id: 'mod-1',
      title: 'SQL Introduction - Urban High Infrastructure Context',
      cluster_id: 'cls-1',
      cluster_name: 'Urban High Infrastructure Teachers',
      manual_id: 'man-1',
      manual_title: '01_SQL_Introduction',
      content: `**1. Classroom Challenge**
In urban schools with high infrastructure, teachers often struggle to engage students in learning programming concepts, particularly SQL, due to the lack of relatable examples and hands-on activities. This challenge leads to disinterest and difficulty in grasping SQL fundamentals among students.

**2. Why This Matters**
Understanding SQL is crucial in today's data-driven world, as emphasized by the National Education Policy 2020, which highlights the importance of equipping students with skills in emerging technologies. Mastery of SQL enables students to manage, analyze, and interpret data effectively, contributing to their development as proficient users of technology and potentially leading to career opportunities in data science and related fields.

**3. Suggested Teaching Approach**
To teach SQL effectively in this cluster, teachers should adapt a structured approach that includes introducing the basics of DBMS (Database Management System) and SQL Server, explaining types of databases, and discussing database structure. They should also cover how tables are stored, types of SQL commands, and the importance of learning SQL. Utilizing real-world examples, such as managing a school's database or analyzing student performance data, can make the learning process more engaging and relevant.

**4. Low-Resource Activity**
Title: "Designing a School Database"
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
      language: 'english',
      status: 'approved',
      created_at: '2024-01-16T10:00:00Z',
      approved_at: '2024-01-17T09:00:00Z',
      duration_minutes: 45
    }
  ],

  // Admin Overview Stats
  adminOverview: {
    total_schools: 5,
    total_teachers: 150,
    total_clusters: 3,
    total_manuals: 1,
    total_modules: 1,
    modules_pending_review: 0,
    modules_approved: 1,
    recent_activity: [
      {
        id: 'act-1',
        type: 'school_added',
        description: 'New school registered: Government School Chennai',
        timestamp: '2024-01-25T10:00:00Z'
      },
      {
        id: 'act-2',
        type: 'manual_uploaded',
        description: 'Manual uploaded: Digital Learning Tools for Teachers',
        timestamp: '2024-02-01T10:00:00Z'
      },
      {
        id: 'act-3',
        type: 'module_approved',
        description: 'Module approved: Basic Teaching Methods for Tribal Areas',
        timestamp: '2024-02-03T08:00:00Z'
      }
    ],
    completion_rate: 68,
    engagement_score: 85
  },

  // Principal Dashboard Stats
  principalStats: {
    total_teachers: 45,
    active_clusters: 1,
    modules_completed: 28,
    modules_in_progress: 12,
    avg_completion_rate: 75,
    recent_completions: [
      {
        teacher_name: 'Priya Sharma',
        module_title: 'Introduction to NEP 2020',
        completed_at: '2024-01-20T14:30:00Z'
      },
      {
        teacher_name: 'Rahul Verma',
        module_title: 'Classroom Management Strategies',
        completed_at: '2024-01-22T16:00:00Z'
      }
    ]
  },

  // Users for authentication
  users: [
    {
      id: 'user-1',
      email: 'admin@shiksha-setu.gov.in',
      password: 'admin123',
      name: 'System Administrator',
      role: 'admin',
      created_at: '2024-01-01T00:00:00Z'
    },
    {
      id: 'user-2',
      email: 'principal@kvmumbai.edu.in',
      password: 'principal123',
      name: 'Dr. Rajesh Kumar',
      role: 'principal',
      school_id: 'sch-1',
      created_at: '2024-01-15T10:00:00Z'
    },
    {
      id: 'user-3',
      email: 'principal@ghspune.edu.in',
      password: 'principal123',
      name: 'Mrs. Anita Deshmukh',
      role: 'principal',
      school_id: 'sch-2',
      created_at: '2024-01-20T09:00:00Z'
    },
    {
      id: 'user-4',
      email: 'meera@school.edu.in',
      password: 'meera123',
      name: 'Principal Meera',
      role: 'principal',
      school_id: 'sch-3',
      created_at: '2024-02-01T08:00:00Z'
    }
  ]
};

// Helper function to simulate API delay
export const simulateDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Helper to get data by ID
export const getById = (collection, id) => {
  return sampleData[collection].find(item => item.id === id);
};

// Helper to filter data
export const filterData = (collection, filters) => {
  return sampleData[collection].filter(item => {
    return Object.entries(filters).every(([key, value]) => {
      if (value === null || value === undefined) return true;
      return item[key] === value;
    });
  });
};

export default sampleData;
