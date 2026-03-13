// Mock Data for Internships and Jobs
const jobListings = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "TechNova Solutions",
    location: "San Francisco, CA",
    type: "Internship",
    workModality: "Remote",
    compensation: "Paid ($25/hr)",
    duration: "3 Months",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    description: "Join our dynamic team to build scalable user interfaces. You will work closely with designers and senior developers to implement modern web applications.",
    postedAt: "2 days ago",
    logo: "https://ui-avatars.com/api/?name=TechNova&background=4f46e5&color=fff&size=64"
  },
  {
    id: 2,
    title: "Backend Engineering Intern",
    company: "DataSync Inc.",
    location: "New York, NY",
    type: "Internship",
    workModality: "Local",
    compensation: "Paid ($30/hr)",
    duration: "6 Months",
    skills: ["Node.js", "Python", "SQL", "MongoDB"],
    description: "Help build robust APIs and manage databases for our high-traffic platform. Ideal for students who love solving complex algorithmic challenges.",
    postedAt: "1 week ago",
    logo: "https://ui-avatars.com/api/?name=DataSync&background=0ea5e9&color=fff&size=64"
  },
  {
    id: 3,
    title: "UI/UX Design Intern",
    company: "Creative Minds",
    location: "Austin, TX",
    type: "Internship",
    workModality: "Hybrid",
    compensation: "Unpaid / Academic Credit",
    duration: "4 Months",
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
    description: "Assist our lead designers in creating beautiful and intuitive user experiences. Get hands-on experience in user research and wireframing.",
    postedAt: "3 days ago",
    logo: "https://ui-avatars.com/api/?name=Creative&background=f43f5e&color=fff&size=64"
  },
  {
    id: 4,
    title: "Full Stack Developer",
    company: "StartupZ",
    location: "Seattle, WA",
    type: "Job",
    workModality: "Remote",
    compensation: "Paid ($80k/yr)",
    duration: "Full-time",
    skills: ["JavaScript", "React", "Node.js", "PostgreSQL"],
    description: "Looking for a fresh graduate to join our fast-growing startup. You will be responsible for end-to-end development of our core product.",
    postedAt: "5 hours ago",
    logo: "https://ui-avatars.com/api/?name=StartupZ&background=10b981&color=fff&size=64"
  },
  {
    id: 5,
    title: "Data Science Intern",
    company: "Analytics Pros",
    location: "Remote",
    type: "Internship",
    workModality: "Remote",
    compensation: "Paid ($20/hr)",
    duration: "3 Months",
    skills: ["Python", "Pandas", "Machine Learning", "SQL"],
    description: "Work on real-world datasets to extract meaningful insights. Experience with data visualization tools is a plus.",
    postedAt: "1 day ago",
    logo: "https://ui-avatars.com/api/?name=Analytics&background=f59e0b&color=fff&size=64"
  },
  {
    id: 6,
    title: "Web Development Intern",
    company: "Local Business Hub",
    location: "Chicago, IL",
    type: "Internship",
    workModality: "Local",
    compensation: "Unpaid / Academic Credit",
    duration: "2 Months",
    skills: ["HTML", "CSS", "JavaScript", "WordPress"],
    description: "Help local businesses establish their online presence. Great opportunity to build a portfolio of diverse websites.",
    postedAt: "4 days ago",
    logo: "https://ui-avatars.com/api/?name=LocalHub&background=8b5cf6&color=fff&size=64"
  },
  {
    id: 7,
    title: "Mobile App Developer Intern",
    company: "Appify",
    location: "Los Angeles, CA",
    type: "Internship",
    workModality: "Hybrid",
    compensation: "Paid ($28/hr)",
    duration: "4 Months",
    skills: ["React Native", "JavaScript", "Firebase"],
    description: "Contribute to the development of an innovative mobile app. Learn cross-platform mobile development best practices.",
    postedAt: "2 weeks ago",
    logo: "https://ui-avatars.com/api/?name=Appify&background=ec4899&color=fff&size=64"
  },
  {
    id: 8,
    title: "Junior Python Developer",
    company: "CodeCraft",
    location: "Denver, CO",
    type: "Job",
    workModality: "Remote",
    compensation: "Paid ($65k/yr)",
    duration: "Full-time",
    skills: ["Python", "Django", "REST APIs", "Git"],
    description: "Entry-level position for a Python enthusiast. You will be building scalable web APIs and integrating third-party services.",
    postedAt: "Just now",
    logo: "https://ui-avatars.com/api/?name=CodeCraft&background=14b8a6&color=fff&size=64"
  }
];

// Helper function to get jobs by matching skills
function getJobsBySkills(userSkillsInput) {
  if (!userSkillsInput || userSkillsInput.trim() === "") {
    return jobListings;
  }

  // Convert user input to an array of lowercase skill strings
  const userSkills = userSkillsInput
    .split(',')
    .map(s => s.trim().toLowerCase())
    .filter(s => s.length > 0);

  return jobListings.filter(job => {
    // Check if any of the job's skills match the user's input skills
    return job.skills.some(jobSkill => {
      const lowerJobSkill = jobSkill.toLowerCase();
      // Partial match: e.g., user inputs "react", it matches "React Native"
      return userSkills.some(userSkill => lowerJobSkill.includes(userSkill) || userSkill.includes(lowerJobSkill));
    });
  });
}
