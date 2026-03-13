require('dotenv').config();
const mongoose = require('mongoose');
const Job = require('./models/Job');

const jobListings = [
  {
    title: "Frontend Developer Intern",
    company: "TechNova Solutions",
    location: "San Francisco, CA",
    type: "Internship",
    workModality: "Remote",
    compensation: "Paid ($25/hr)",
    duration: "3 Months",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    description: "Join our dynamic team to build scalable user interfaces. You will work closely with designers and senior developers to implement modern web applications.",
    logo: "https://ui-avatars.com/api/?name=TechNova&background=4f46e5&color=fff&size=64"
  },
  {
    title: "Backend Engineering Intern",
    company: "DataSync Inc.",
    location: "New York, NY",
    type: "Internship",
    workModality: "Local",
    compensation: "Paid ($30/hr)",
    duration: "6 Months",
    skills: ["Node.js", "Python", "SQL", "MongoDB"],
    description: "Help build robust APIs and manage databases for our high-traffic platform. Ideal for students who love solving complex algorithmic challenges.",
    logo: "https://ui-avatars.com/api/?name=DataSync&background=0ea5e9&color=fff&size=64"
  },
  {
    title: "UI/UX Design Intern",
    company: "Creative Minds",
    location: "Austin, TX",
    type: "Internship",
    workModality: "Hybrid",
    compensation: "Unpaid / Academic Credit",
    duration: "4 Months",
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
    description: "Assist our lead designers in creating beautiful and intuitive user experiences. Get hands-on experience in user research and wireframing.",
    logo: "https://ui-avatars.com/api/?name=Creative&background=f43f5e&color=fff&size=64"
  },
  {
    title: "Full Stack Developer",
    company: "StartupZ",
    location: "Seattle, WA",
    type: "Job",
    workModality: "Remote",
    compensation: "Paid ($80k/yr)",
    duration: "Full-time",
    skills: ["JavaScript", "React", "Node.js", "PostgreSQL"],
    description: "Looking for a fresh graduate to join our fast-growing startup. You will be responsible for end-to-end development of our core product.",
    logo: "https://ui-avatars.com/api/?name=StartupZ&background=10b981&color=fff&size=64"
  },
  {
    title: "Data Science Intern",
    company: "Analytics Pros",
    location: "Remote",
    type: "Internship",
    workModality: "Remote",
    compensation: "Paid ($20/hr)",
    duration: "3 Months",
    skills: ["Python", "Pandas", "Machine Learning", "SQL"],
    description: "Work on real-world datasets to extract meaningful insights. Experience with data visualization tools is a plus.",
    logo: "https://ui-avatars.com/api/?name=Analytics&background=f59e0b&color=fff&size=64"
  },
  {
    title: "Web Development Intern",
    company: "Local Business Hub",
    location: "Chicago, IL",
    type: "Internship",
    workModality: "Local",
    compensation: "Unpaid / Academic Credit",
    duration: "2 Months",
    skills: ["HTML", "CSS", "JavaScript", "WordPress"],
    description: "Help local businesses establish their online presence. Great opportunity to build a portfolio of diverse websites.",
    logo: "https://ui-avatars.com/api/?name=LocalHub&background=8b5cf6&color=fff&size=64"
  },
  {
    title: "Mobile App Developer Intern",
    company: "Appify",
    location: "Los Angeles, CA",
    type: "Internship",
    workModality: "Hybrid",
    compensation: "Paid ($28/hr)",
    duration: "4 Months",
    skills: ["React Native", "JavaScript", "Firebase"],
    description: "Contribute to the development of an innovative mobile app. Learn cross-platform mobile development best practices.",
    logo: "https://ui-avatars.com/api/?name=Appify&background=ec4899&color=fff&size=64"
  },
  {
    title: "Junior Python Developer",
    company: "CodeCraft",
    location: "Denver, CO",
    type: "Job",
    workModality: "Remote",
    compensation: "Paid ($65k/yr)",
    duration: "Full-time",
    skills: ["Python", "Django", "REST APIs", "Git"],
    description: "Entry-level position for a Python enthusiast. You will be building scalable web APIs and integrating third-party services.",
    logo: "https://ui-avatars.com/api/?name=CodeCraft&background=14b8a6&color=fff&size=64"
  }
];

const seedDatabase = async () => {
  try {
    if (!process.env.MONGO_URI || process.env.MONGO_URI === 'your_mongodb_atlas_connection_string_here') {
      console.error('❌ Error: Please provide a valid MONGO_URI in the .env file before seeding.');
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB');

    console.log('Clearing old jobs...');
    await Job.deleteMany({});

    console.log('Inserting new seed data...');
    await Job.insertMany(jobListings);

    console.log('✅ Database seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
