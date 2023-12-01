const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');
const Skill = require('../models/Skill');
const Course = require('../models/Course');

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx', '.txt'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) cb(null, true);
    else cb(new Error('Only PDF, DOC, DOCX, TXT files allowed'));
  }
});

// All known skills/keywords to scan for in resume
const SKILL_KEYWORDS = [
  // AI/ML
  'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'keras', 'scikit-learn',
  'nlp', 'natural language processing', 'computer vision', 'neural network', 'cnn', 'rnn',
  'transformer', 'bert', 'gpt', 'llm', 'large language model', 'mlops', 'feature engineering',
  'prompt engineering', 'opencv', 'yolo', 'hugging face', 'langchain',
  // Data Science
  'python', 'r', 'sql', 'pandas', 'numpy', 'matplotlib', 'seaborn', 'jupyter',
  'tableau', 'power bi', 'apache spark', 'hadoop', 'kafka', 'airflow', 'dbt',
  'data engineering', 'etl', 'data pipeline', 'statistics', 'analytics',
  // Cybersecurity
  'cybersecurity', 'penetration testing', 'ethical hacking', 'nmap', 'metasploit',
  'wireshark', 'siem', 'soc', 'zero trust', 'cloud security', 'network security',
  'threat intelligence', 'incident response', 'cryptography', 'firewalls', 'kali linux',
  // Cloud
  'aws', 'azure', 'gcp', 'google cloud', 'docker', 'kubernetes', 'terraform',
  'ansible', 'jenkins', 'ci/cd', 'devops', 'serverless', 'lambda', 'ec2', 's3',
  'infrastructure as code', 'helm', 'istio', 'microservices',
  // Green Energy
  'solar', 'wind energy', 'renewable energy', 'pvyst', 'energy storage', 'smart grid',
  'carbon footprint', 'sustainability', 'autocad', 'matlab', 'energy modeling',
  // Web Dev
  'javascript', 'typescript', 'react', 'node.js', 'express', 'vue', 'angular',
  'html', 'css', 'mongodb', 'postgresql', 'mysql', 'graphql', 'rest api', 'git',
  // General
  'java', 'c++', 'c#', 'golang', 'rust', 'scala', 'spark', 'linux', 'bash',
  'agile', 'scrum', 'project management', 'communication', 'leadership'
];

// Extract text from uploaded file
async function extractText(filePath, mimetype) {
  const ext = path.extname(filePath).toLowerCase();
  try {
    if (ext === '.pdf') {
      const buffer = fs.readFileSync(filePath);
      const data = await pdfParse(buffer);
      return data.text;
    } else if (ext === '.docx') {
      const result = await mammoth.extractRawText({ path: filePath });
      return result.value;
    } else if (ext === '.txt') {
      return fs.readFileSync(filePath, 'utf8');
    }
    return '';
  } catch (e) {
    console.error('Text extraction error:', e);
    return '';
  }
}

// Scan text for known skills
function extractSkillsFromText(text) {
  const lower = text.toLowerCase();
  const found = [];
  SKILL_KEYWORDS.forEach(skill => {
    if (lower.includes(skill.toLowerCase())) {
      found.push(skill.charAt(0).toUpperCase() + skill.slice(1));
    }
  });
  return [...new Set(found)];
}

// Categorize found skills
function categorizeSkills(skills) {
  const categories = {
    'AI/ML': ['Machine learning','Deep learning','Tensorflow','Pytorch','Keras','Scikit-learn','Nlp','Natural language processing','Computer vision','Neural network','Cnn','Rnn','Transformer','Bert','Gpt','Llm','Large language model','Mlops','Feature engineering','Prompt engineering','Opencv','Yolo','Hugging face','Langchain'],
    'Data Science': ['Python','R','Sql','Pandas','Numpy','Matplotlib','Seaborn','Jupyter','Tableau','Power bi','Apache spark','Hadoop','Kafka','Airflow','Dbt','Data engineering','Etl','Data pipeline','Statistics','Analytics'],
    'Cybersecurity': ['Cybersecurity','Penetration testing','Ethical hacking','Nmap','Metasploit','Wireshark','Siem','Soc','Zero trust','Cloud security','Network security','Threat intelligence','Incident response','Cryptography','Firewalls','Kali linux'],
    'Cloud': ['Aws','Azure','Gcp','Google cloud','Docker','Kubernetes','Terraform','Ansible','Jenkins','Ci/cd','Devops','Serverless','Lambda','Ec2','S3','Infrastructure as code','Helm','Istio','Microservices'],
    'Green Energy': ['Solar','Wind energy','Renewable energy','Pvyst','Energy storage','Smart grid','Carbon footprint','Sustainability','Autocad','Matlab','Energy modeling'],
    'Web Dev': ['Javascript','Typescript','React','Node.js','Express','Vue','Angular','Html','Css','Mongodb','Postgresql','Mysql','Graphql','Rest api','Git']
  };

  const result = {};
  skills.forEach(skill => {
    for (const [cat, catSkills] of Object.entries(categories)) {
      if (catSkills.some(s => s.toLowerCase() === skill.toLowerCase())) {
        if (!result[cat]) result[cat] = [];
        result[cat].push(skill);
        break;
      }
    }
  });
  return result;
}