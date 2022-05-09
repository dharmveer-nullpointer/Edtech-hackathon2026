require('dotenv').config();
const mongoose = require('mongoose');
const Skill = require('../models/Skill');
const Job = require('../models/Job');
const Course = require('../models/Course');

mongoose.connect(process.env.MONGODB_URI).then(() => console.log('Connected for seeding...'));

const skills = [
  // AI/ML
  { name: 'Machine Learning', category: 'AI/ML', demandScore: 95, supplyScore: 45, trending: true, growthRate: 38, avgSalaryBoost: 35, tags: ['python', 'tensorflow'], relatedJobs: ['ML Engineer'] },
  { name: 'Large Language Models', category: 'AI/ML', demandScore: 98, supplyScore: 20, trending: true, growthRate: 150, avgSalaryBoost: 45, tags: ['GPT', 'transformers'] },
  { name: 'Computer Vision', category: 'AI/ML', demandScore: 85, supplyScore: 35, trending: true, growthRate: 42, avgSalaryBoost: 30, tags: ['CNN', 'OpenCV'] },
  { name: 'MLOps', category: 'AI/ML', demandScore: 88, supplyScore: 25, trending: true, growthRate: 65, avgSalaryBoost: 38, tags: ['kubernetes', 'docker'] },
  { name: 'Prompt Engineering', category: 'AI/ML', demandScore: 80, supplyScore: 15, trending: true, growthRate: 200, avgSalaryBoost: 25, tags: ['GPT', 'Claude'] },
  // Cybersecurity
  { name: 'Zero Trust Security', category: 'Cybersecurity', demandScore: 90, supplyScore: 30, trending: true, growthRate: 55, avgSalaryBoost: 40 },
  { name: 'Penetration Testing', category: 'Cybersecurity', demandScore: 88, supplyScore: 40, trending: false, growthRate: 28, avgSalaryBoost: 35 },
  { name: 'Cloud Security', category: 'Cybersecurity', demandScore: 92, supplyScore: 35, trending: true, growthRate: 48, avgSalaryBoost: 42 },
  { name: 'SIEM & SOC', category: 'Cybersecurity', demandScore: 85, supplyScore: 38, trending: false, growthRate: 22, avgSalaryBoost: 30 },
  { name: 'Threat Intelligence', category: 'Cybersecurity', demandScore: 82, supplyScore: 28, trending: true, growthRate: 35, avgSalaryBoost: 32 },
  // Data Science
  { name: 'Apache Spark', category: 'Data Science', demandScore: 85, supplyScore: 40, trending: false, growthRate: 20, avgSalaryBoost: 28 },
  { name: 'Data Engineering', category: 'Data Science', demandScore: 92, supplyScore: 38, trending: true, growthRate: 45, avgSalaryBoost: 35 },
  { name: 'Real-time Analytics', category: 'Data Science', demandScore: 88, supplyScore: 30, trending: true, growthRate: 52, avgSalaryBoost: 33 },
  { name: 'Feature Engineering', category: 'Data Science', demandScore: 80, supplyScore: 42, trending: false, growthRate: 18, avgSalaryBoost: 25 },
  { name: 'Business Intelligence', category: 'Data Science', demandScore: 78, supplyScore: 55, trending: false, growthRate: 12, avgSalaryBoost: 20 },
  // Green Energy
  { name: 'Solar PV Design', category: 'Green Energy', demandScore: 88, supplyScore: 28, trending: true, growthRate: 60, avgSalaryBoost: 30 },
  { name: 'Energy Storage Systems', category: 'Green Energy', demandScore: 90, supplyScore: 20, trending: true, growthRate: 75, avgSalaryBoost: 35 },
  { name: 'Smart Grid Technology', category: 'Green Energy', demandScore: 85, supplyScore: 25, trending: true, growthRate: 55, avgSalaryBoost: 32 },
  { name: 'Carbon Footprint Analysis', category: 'Green Energy', demandScore: 80, supplyScore: 30, trending: true, growthRate: 48, avgSalaryBoost: 28 },
  { name: 'Wind Energy Engineering', category: 'Green Energy', demandScore: 78, supplyScore: 32, trending: false, growthRate: 35, avgSalaryBoost: 30 },
  // Cloud
  { name: 'Kubernetes', category: 'Cloud', demandScore: 92, supplyScore: 42, trending: true, growthRate: 40, avgSalaryBoost: 38 },
  { name: 'AWS Solutions Architecture', category: 'Cloud', demandScore: 90, supplyScore: 48, trending: false, growthRate: 25, avgSalaryBoost: 35 },
  { name: 'Serverless Computing', category: 'Cloud', demandScore: 85, supplyScore: 38, trending: true, growthRate: 42, avgSalaryBoost: 30 },
  { name: 'Infrastructure as Code', category: 'Cloud', demandScore: 88, supplyScore: 35, trending: true, growthRate: 38, avgSalaryBoost: 32 },
];

const jobs = [
  { title: 'ML Engineer', company: 'TechCorp AI', sector: 'AI/ML', requiredSkills: ['Machine Learning', 'Python', 'MLOps', 'Large Language Models'], avgSalary: 140000, openings: 45, experience: 'Mid' },
  { title: 'LLM Research Engineer', company: 'OpenAI Labs', sector: 'AI/ML', requiredSkills: ['Large Language Models', 'Python', 'Prompt Engineering', 'Machine Learning'], avgSalary: 185000, openings: 20, experience: 'Senior' },
  { title: 'AI Product Engineer', company: 'StartupXYZ', sector: 'AI/ML', requiredSkills: ['Machine Learning', 'Prompt Engineering', 'Python', 'Computer Vision'], avgSalary: 120000, openings: 30, experience: 'Entry' },
  { title: 'Cybersecurity Analyst', company: 'SecureNet', sector: 'Cybersecurity', requiredSkills: ['Zero Trust Security', 'SIEM & SOC', 'Cloud Security', 'Threat Intelligence'], avgSalary: 110000, openings: 60, experience: 'Mid' },
  { title: 'Cloud Security Architect', company: 'CloudGuard', sector: 'Cybersecurity', requiredSkills: ['Cloud Security', 'Zero Trust Security', 'Penetration Testing'], avgSalary: 155000, openings: 25, experience: 'Senior' },
  { title: 'Data Engineer', company: 'DataWave', sector: 'Data Science', requiredSkills: ['Data Engineering', 'Apache Spark', 'Real-time Analytics', 'Python'], avgSalary: 125000, openings: 80, experience: 'Mid' },
  { title: 'Senior Data Scientist', company: 'AnalyticsHub', sector: 'Data Science', requiredSkills: ['Machine Learning', 'Data Engineering', 'Feature Engineering', 'Python'], avgSalary: 145000, openings: 35, experience: 'Senior' },
  { title: 'Solar Energy Engineer', company: 'GreenFuture', sector: 'Green Energy', requiredSkills: ['Solar PV Design', 'Energy Storage Systems', 'Smart Grid Technology'], avgSalary: 95000, openings: 40, experience: 'Mid' },
  { title: 'Smart Grid Specialist', company: 'PowerGrid Inc', sector: 'Green Energy', requiredSkills: ['Smart Grid Technology', 'Energy Storage Systems', 'Carbon Footprint Analysis'], avgSalary: 105000, openings: 25, experience: 'Senior' },
  { title: 'DevOps / Cloud Engineer', company: 'CloudScale', sector: 'Cloud', requiredSkills: ['Kubernetes', 'Infrastructure as Code', 'AWS Solutions Architecture'], avgSalary: 130000, openings: 70, experience: 'Mid' },
  { title: 'Platform Engineer', company: 'InfraFirst', sector: 'Cloud', requiredSkills: ['Kubernetes', 'Serverless Computing', 'Infrastructure as Code'], avgSalary: 140000, openings: 50, experience: 'Senior' },
];

const courses = [
  { title: 'Machine Learning Specialization', provider: 'Coursera (DeepLearning.AI)', type: 'Certification', skills: ['Machine Learning', 'Python', 'Neural Networks'], sector: 'AI/ML', duration: '3 months', difficulty: 'Intermediate', rating: 4.9, price: 49, relevanceScore: 98, enrollments: 850000 },
  { title: 'LLM Engineering: Master AI & LLMs', provider: 'Udemy', type: 'Course', skills: ['Large Language Models', 'Prompt Engineering', 'Python'], sector: 'AI/ML', duration: '6 weeks', difficulty: 'Advanced', rating: 4.7, price: 89, relevanceScore: 99, enrollments: 45000 },
  { title: 'MLOps Fundamentals on GCP', provider: 'Google (Coursera)', type: 'Certification', skills: ['MLOps', 'Machine Learning', 'Kubernetes'], sector: 'AI/ML', duration: '8 weeks', difficulty: 'Advanced', rating: 4.6, price: 49, relevanceScore: 95, enrollments: 60000 },
  { title: 'Cybersecurity Professional Certificate', provider: 'Google (Coursera)', type: 'Certification', skills: ['Zero Trust Security', 'SIEM & SOC', 'Threat Intelligence'], sector: 'Cybersecurity', duration: '6 months', difficulty: 'Beginner', rating: 4.8, price: 49, relevanceScore: 96, enrollments: 500000 },
  { title: 'AWS Certified Security Specialty', provider: 'AWS Training', type: 'Certification', skills: ['Cloud Security', 'AWS Solutions Architecture', 'Zero Trust Security'], sector: 'Cybersecurity', duration: '4 months', difficulty: 'Advanced', rating: 4.7, price: 300, relevanceScore: 95, enrollments: 120000 },
  { title: 'Data Engineering with Python', provider: 'DataCamp', type: 'Course', skills: ['Data Engineering', 'Apache Spark', 'Real-time Analytics'], sector: 'Data Science', duration: '10 weeks', difficulty: 'Intermediate', rating: 4.6, price: 25, relevanceScore: 94, enrollments: 200000 },
  { title: 'Solar Energy Fundamentals', provider: 'edX (Duke University)', type: 'Course', skills: ['Solar PV Design', 'Energy Storage Systems'], sector: 'Green Energy', duration: '8 weeks', difficulty: 'Beginner', rating: 4.5, price: 0, relevanceScore: 90, enrollments: 35000 },
  { title: 'Smart Grid & Energy Storage', provider: 'Coursera', type: 'Certification', skills: ['Smart Grid Technology', 'Energy Storage Systems', 'Carbon Footprint Analysis'], sector: 'Green Energy', duration: '12 weeks', difficulty: 'Intermediate', rating: 4.4, price: 49, relevanceScore: 92, enrollments: 18000 },
  { title: 'Kubernetes for Developers', provider: 'Linux Foundation', type: 'Certification', skills: ['Kubernetes', 'Infrastructure as Code', 'Serverless Computing'], sector: 'Cloud', duration: '6 weeks', difficulty: 'Intermediate', rating: 4.8, price: 395, relevanceScore: 97, enrollments: 75000 },
  { title: 'AWS Solutions Architect Associate', provider: 'AWS Training', type: 'Certification', skills: ['AWS Solutions Architecture', 'Cloud Security', 'Serverless Computing'], sector: 'Cloud', duration: '3 months', difficulty: 'Intermediate', rating: 4.7, price: 300, relevanceScore: 96, enrollments: 300000 },
  { title: 'Prompt Engineering for Everyone', provider: 'DeepLearning.AI', type: 'Micro-credential', skills: ['Prompt Engineering', 'Large Language Models'], sector: 'AI/ML', duration: '2 weeks', difficulty: 'Beginner', rating: 4.8, price: 0, relevanceScore: 93, enrollments: 400000 },
  { title: 'Carbon Accounting & Net Zero', provider: 'edX', type: 'Micro-credential', skills: ['Carbon Footprint Analysis', 'Smart Grid Technology'], sector: 'Green Energy', duration: '4 weeks', difficulty: 'Beginner', rating: 4.3, price: 0, relevanceScore: 88, enrollments: 22000 },
];

async function seed() {
  try {
    await Skill.deleteMany({});
    await Job.deleteMany({});
    await Course.deleteMany({});

    await Skill.insertMany(skills);
    await Job.insertMany(jobs);
    await Course.insertMany(courses);

    console.log(`✅ Seeded: ${skills.length} skills, ${jobs.length} jobs, ${courses.length} courses`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
}

seed();