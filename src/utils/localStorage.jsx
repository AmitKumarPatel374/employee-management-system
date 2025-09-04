const employees = [
  {
    id: 1,
    firstName: "Amit",
    email: "employee1@example.com",
    password: "123456",
    taskCount: {
      active: 1,
      newTask: 1,
      completedTask: 1,
      failed: 0
    },
    tasks: [
      {
        title: "Design Homepage",
        description: "Create the homepage UI using Figma",
        date: "2025-07-05",
        category: "Design",
        assignTo: "employee1@example.com",
        active: true,
        newTask: false,
        completedTask: false,
        failed: false
      },
      {
        title: "Fix login bug",
        description: "Resolve the issue in user login on mobile",
        date: "2025-07-02",
        category: "Development",
        assignTo: "employee1@example.com",
        active: false,
        newTask: false,
        completedTask: true,
        failed: false
      },
      {
        title: "Write test cases",
        description: "Add unit tests for product module",
        date: "2025-07-08",
        category: "Testing",
        assignTo: "employee1@example.com",
        active: false,
        newTask: true,
        completedTask: false,
        failed: false
      }
    ]
  },
  {
    id: 2,
    firstName: "Ram",
    email: "employee2@example.com",
    password: "123456",
    taskCount: {
      active: 1,
      newTask: 1,
      completedTask: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Setup CI/CD",
        description: "Configure GitHub Actions for deployment",
        date: "2025-07-04",
        category: "DevOps",
        assignTo: "employee2@example.com",
        active: true,
        newTask: false,
        completedTask: false,
        failed: false
      },
      {
        title: "Prepare API docs",
        description: "Document all REST API endpoints",
        date: "2025-07-09",
        category: "Documentation",
        assignTo: "employee2@example.com",
        active: false,
        newTask: true,
        completedTask: false,
        failed: false
      },
      {
        title: "Integrate payment gateway",
        description: "Add Razorpay to checkout flow",
        date: "2025-07-07",
        category: "Development",
        assignTo: "employee2@example.com",
        active: false,
        newTask: false,
        completedTask: true,
        failed: false
      },
      {
        title: "Analyze performance",
        description: "Use Lighthouse to analyze site performance",
        date: "2025-07-01",
        category: "Analysis",
        assignTo: "employee2@example.com",
        active: false,
        newTask: false,
        completedTask: false,
        failed: true
      }
    ]
  },
  {
    id: 3,
    firstName: "Rahul",
    email: "employee3@example.com",
    password: "123456",
    taskCount: {
      active: 2,
      newTask: 0,
      completedTask: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Create user onboarding flow",
        description: "Design and develop the onboarding experience",
        date: "2025-07-06",
        category: "UX",
        assignTo: "employee3@example.com",
        active: true,
        newTask: false,
        completedTask: false,
        failed: false
      },
      {
        title: "Test checkout process",
        description: "Run QA tests on cart and checkout pages",
        date: "2025-07-03",
        category: "Testing",
        assignTo: "employee3@example.com",
        active: false,
        newTask: false,
        completedTask: true,
        failed: false
      },
      {
        title: "Research competitors",
        description: "Compare top 5 platforms in the market",
        date: "2025-07-02",
        category: "Research",
        assignTo: "employee3@example.com",
        active: false,
        newTask: false,
        completedTask: false,
        failed: true
      },
      {
        title: "UI enhancements",
        description: "Improve button interactions and feedback",
        date: "2025-07-05",
        category: "Design",
        assignTo: "employee3@example.com",
        active: true,
        newTask: false,
        completedTask: false,
        failed: false
      }
    ]
  },
  {
    id: 4,
    firstName: "Vipin",
    email: "employee4@example.com",
    password: "123456",
    taskCount: {
      active: 1,
      newTask: 1,
      completedTask: 1,
      failed: 0
    },
    tasks: [
      {
        title: "Refactor codebase",
        description: "Split monolithic code into modules",
        date: "2025-07-07",
        category: "Development",
        assignTo: "employee4@example.com",
        active: false,
        newTask: true,
        completedTask: false,
        failed: false
      },
      {
        title: "Customer feedback analysis",
        description: "Review recent feedback and categorize issues",
        date: "2025-07-01",
        category: "Support",
        assignTo: "employee4@example.com",
        active: true,
        newTask: false,
        completedTask: false,
        failed: false
      },
      {
        title: "Dark mode implementation",
        description: "Add dark mode toggle to the navbar",
        date: "2025-07-09",
        category: "Feature",
        assignTo: "employee4@example.com",
        active: false,
        newTask: false,
        completedTask: true,
        failed: false
      }
    ]
  },
  {
    id: 5,
    firstName: "Shushil",
    email: "employee5@example.com",
    password: "123456",
    taskCount: {
      active: 1,
      newTask: 1,
      completedTask: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Optimize images",
        description: "Compress all product images",
        date: "2025-07-08",
        category: "Optimization",
        assignTo: "employee5@example.com",
        active: true,
        newTask: false,
        completedTask: false,
        failed: false
      },
      {
        title: "SEO audit",
        description: "Analyze on-page SEO using tools",
        date: "2025-07-04",
        category: "SEO",
        assignTo: "employee5@example.com",
        active: false,
        newTask: false,
        completedTask: true,
        failed: false
      },
      {
        title: "404 page redesign",
        description: "Create a more friendly error page",
        date: "2025-07-06",
        category: "Design",
        assignTo: "employee5@example.com",
        active: false,
        newTask: false,
        completedTask: false,
        failed: true
      },
      {
        title: "Weekly report",
        description: "Send performance summary to admin",
        date: "2025-07-10",
        category: "Reporting",
        assignTo: "employee5@example.com",
        active: false,
        newTask: true,
        completedTask: false,
        failed: false
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    firstName: "Rudra",
    email: "admin@example.com",
    password: "123456"
  }
];


export const setLocalStorage = (data = null) => {
  const projectData = data || { employees, admin }; // fallback to default dummy data
  localStorage.setItem('projectData', JSON.stringify(projectData));
};

// Get the full projectData object from localStorage
export const getLocalStorage = () => {
  const stored = localStorage.getItem('projectData');
  if (stored) {
    return JSON.parse(stored);
  } else {
    // If nothing exists, set default and return it
    const defaultData = { employees, admin };
    localStorage.setItem('projectData', JSON.stringify(defaultData));
    return defaultData;
  }
};