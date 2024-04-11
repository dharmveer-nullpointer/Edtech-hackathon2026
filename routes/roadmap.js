const express = require('express');
const router = express.Router();
const Roadmap = require('../models/Roadmap');

// Built-in roadmap templates (if DB is empty)
const ROADMAP_TEMPLATES = {
  'Machine Learning': {
    skillName: 'Machine Learning',
    sector: 'AI/ML',
    totalWeeks: 16,
    difficulty: 'Intermediate',
    prerequisites: ['Python', 'Statistics', 'Linear Algebra'],
    outcomeJobs: ['ML Engineer', 'Data Scientist', 'AI Researcher'],
    steps: [
      { week: 1, title: 'Python & Math Foundations', description: 'Brush up on Python, NumPy, statistics & linear algebra', skills: ['Python', 'NumPy', 'Statistics'], resources: [{ name: 'Python for Data Science', type: 'Course', url: 'https://coursera.org' }, { name: 'Khan Academy Linear Algebra', type: 'Video', url: 'https://khanacademy.org' }] },
      { week: 2, title: 'Data Manipulation', description: 'Learn Pandas & data preprocessing techniques', skills: ['Pandas', 'Data Cleaning', 'EDA'], resources: [{ name: 'Pandas Documentation', type: 'Article', url: 'https://pandas.pydata.org' }, { name: '10 Minutes to Pandas', type: 'Article', url: 'https://pandas.pydata.org' }] },
      { week: 3, title: 'Supervised Learning - Regression', description: 'Linear regression, polynomial regression, regularization', skills: ['Linear Regression', 'Scikit-learn'], resources: [{ name: 'Scikit-learn Tutorials', type: 'Article', url: 'https://scikit-learn.org' }, { name: 'ML Crash Course (Google)', type: 'Course', url: 'https://developers.google.com/machine-learning/crash-course' }] },
      { week: 4, title: 'Supervised Learning - Classification', description: 'Logistic regression, SVM, KNN, Decision Trees', skills: ['Classification', 'SVM', 'Decision Trees'], resources: [{ name: 'Classification Algorithms', type: 'Video', url: 'https://coursera.org' }] },
      { week: 5, title: 'Model Evaluation', description: 'Cross-validation, metrics, bias-variance tradeoff', skills: ['Model Evaluation', 'Cross-validation'], resources: [{ name: 'Model Evaluation Guide', type: 'Article', url: 'https://scikit-learn.org' }] },
      { week: 6, title: 'Ensemble Methods', description: 'Random Forests, Gradient Boosting, XGBoost', skills: ['Random Forest', 'XGBoost', 'Ensemble Methods'], resources: [{ name: 'XGBoost Documentation', type: 'Article', url: 'https://xgboost.readthedocs.io' }] },
      { week: 7, title: 'Unsupervised Learning', description: 'K-Means, PCA, Dimensionality Reduction', skills: ['Clustering', 'PCA', 'K-Means'], resources: [{ name: 'Unsupervised ML Course', type: 'Course', url: 'https://coursera.org' }] },
      { week: 8, title: 'Neural Networks Basics', description: 'Perceptrons, activation functions, backpropagation', skills: ['Neural Networks', 'Deep Learning'], resources: [{ name: 'Neural Networks & Deep Learning', type: 'Course', url: 'https://deeplearning.ai' }] },
      { week: 9, title: 'Deep Learning with TensorFlow', description: 'Build and train deep neural networks with TensorFlow/Keras', skills: ['TensorFlow', 'Keras'], resources: [{ name: 'TensorFlow Tutorials', type: 'Article', url: 'https://tensorflow.org' }] },
      { week: 10, title: 'Convolutional Neural Networks', description: 'Image classification, object detection with CNNs', skills: ['CNN', 'Computer Vision'], resources: [{ name: 'CNN Explainer', type: 'Article', url: 'https://poloclub.github.io/cnn-explainer/' }] },
      { week: 11, title: 'Natural Language Processing', description: 'Text preprocessing, word embeddings, BERT basics', skills: ['NLP', 'BERT', 'Transformers'], resources: [{ name: 'HuggingFace NLP Course', type: 'Course', url: 'https://huggingface.co/learn' }] },
      { week: 12, title: 'MLOps Fundamentals', description: 'Model deployment, monitoring, CI/CD for ML', skills: ['MLOps', 'Docker', 'API'], resources: [{ name: 'MLOps Zoomcamp', type: 'Course', url: 'https://github.com/DataTalksClub/mlops-zoomcamp' }] },
      { week: 13, title: 'Capstone Project', description: 'Build an end-to-end ML project and deploy it', skills: ['Project', 'Portfolio'], resources: [{ name: 'Kaggle Competitions', type: 'Practice', url: 'https://kaggle.com' }] }
    ]
  },
  'Cybersecurity': {
    skillName: 'Cybersecurity',
    sector: 'Cybersecurity',
    totalWeeks: 14,
    difficulty: 'Intermediate',
    prerequisites: ['Networking Basics', 'Linux', 'Python'],
    outcomeJobs: ['Security Analyst', 'Penetration Tester', 'SOC Analyst'],
    steps: [
      { week: 1, title: 'Networking Fundamentals', description: 'TCP/IP, OSI model, DNS, HTTP, subnetting', skills: ['Networking', 'TCP/IP'], resources: [{ name: 'CompTIA Network+ Study Guide', type: 'Course', url: 'https://comptia.org' }] },
      { week: 2, title: 'Linux for Security', description: 'Linux CLI, file permissions, bash scripting', skills: ['Linux', 'Bash'], resources: [{ name: 'Linux Command Line', type: 'Course', url: 'https://linuxcommand.org' }] },
      { week: 3, title: 'Security Fundamentals', description: 'CIA triad, authentication, encryption basics', skills: ['Cryptography', 'Authentication'], resources: [{ name: 'Google Cybersecurity Certificate', type: 'Certification', url: 'https://coursera.org' }] },
      { week: 4, title: 'Threat Landscape', description: 'Malware types, attack vectors, social engineering', skills: ['Threat Intelligence', 'Malware Analysis'], resources: [{ name: 'MITRE ATT&CK Framework', type: 'Article', url: 'https://attack.mitre.org' }] },
      { week: 5, title: 'Network Security', description: 'Firewalls, IDS/IPS, VPNs, network monitoring', skills: ['Network Security', 'Firewalls'], resources: [{ name: 'Wireshark Tutorial', type: 'Video', url: 'https://youtube.com' }] },
      { week: 6, title: 'Web Application Security', description: 'OWASP Top 10, XSS, SQL injection, CSRF', skills: ['Web Security', 'OWASP'], resources: [{ name: 'OWASP Web Security Testing Guide', type: 'Article', url: 'https://owasp.org' }] },
      { week: 7, title: 'Penetration Testing Basics', description: 'Recon, scanning, exploitation with Kali Linux', skills: ['Penetration Testing', 'Kali Linux', 'Nmap'], resources: [{ name: 'TryHackMe Beginner Path', type: 'Practice', url: 'https://tryhackme.com' }] },
      { week: 8, title: 'SIEM & SOC Operations', description: 'Log analysis, SIEM tools, incident detection', skills: ['SIEM & SOC', 'Log Analysis'], resources: [{ name: 'Splunk Free Training', type: 'Course', url: 'https://education.splunk.com' }] },
      { week: 9, title: 'Cloud Security', description: 'AWS/Azure security, IAM, cloud threat models', skills: ['Cloud Security', 'IAM'], resources: [{ name: 'AWS Security Specialty Prep', type: 'Course', url: 'https://aws.amazon.com/training' }] },
      { week: 10, title: 'Zero Trust Architecture', description: 'Zero trust principles, identity-based security', skills: ['Zero Trust Security'], resources: [{ name: 'NIST Zero Trust Architecture', type: 'Article', url: 'https://nist.gov' }] },
      { week: 11, title: 'Incident Response', description: 'IR process, forensics, containment & recovery', skills: ['Incident Response', 'Digital Forensics'], resources: [{ name: 'SANS Incident Response', type: 'Article', url: 'https://sans.org' }] },
      { week: 12, title: 'Certifications Prep', description: 'CompTIA Security+, CEH, or CISSP preparation', skills: ['CompTIA Security+', 'CEH'], resources: [{ name: 'CompTIA Security+ Study Guide', type: 'Course', url: 'https://comptia.org' }] },
      { week: 13, title: 'CTF Practice', description: 'Capture The Flag competitions for real-world practice', skills: ['Ethical Hacking', 'CTF'], resources: [{ name: 'HackTheBox', type: 'Practice', url: 'https://hackthebox.com' }, { name: 'PicoCTF', type: 'Practice', url: 'https://picoctf.org' }] }
    ]
  },
  'Data Science': {
    skillName: 'Data Science',
    sector: 'Data Science',
    totalWeeks: 14,
    difficulty: 'Intermediate',
    prerequisites: ['Python or R', 'Basic Statistics'],
    outcomeJobs: ['Data Scientist', 'Data Analyst', 'Data Engineer'],
    steps: [
      { week: 1, title: 'Python & R Basics', description: 'Core programming for data science', skills: ['Python', 'R'], resources: [{ name: 'Python for Everybody', type: 'Course', url: 'https://coursera.org' }] },
      { week: 2, title: 'Statistics & Probability', description: 'Descriptive stats, distributions, hypothesis testing', skills: ['Statistics', 'Probability'], resources: [{ name: 'Statistics for Data Science', type: 'Course', url: 'https://coursera.org' }] },
      { week: 3, title: 'Data Wrangling', description: 'Pandas, data cleaning, missing values, outliers', skills: ['Pandas', 'Data Cleaning'], resources: [{ name: 'Data Cleaning with Pandas', type: 'Course', url: 'https://datacamp.com' }] },
      { week: 4, title: 'Data Visualization', description: 'Matplotlib, Seaborn, Plotly, storytelling with data', skills: ['Matplotlib', 'Seaborn', 'Tableau'], resources: [{ name: 'Data Visualization with Python', type: 'Course', url: 'https://coursera.org' }] },
      { week: 5, title: 'SQL & Databases', description: 'SQL queries, joins, window functions, NoSQL basics', skills: ['SQL', 'PostgreSQL', 'MongoDB'], resources: [{ name: 'SQL for Data Analysis', type: 'Course', url: 'https://datacamp.com' }] },
      { week: 6, title: 'Machine Learning for DS', description: 'ML algorithms applied to data science problems', skills: ['Machine Learning', 'Scikit-learn', 'Feature Engineering'], resources: [{ name: 'Applied ML in Python', type: 'Course', url: 'https://coursera.org' }] },
      { week: 7, title: 'Big Data with Spark', description: 'Apache Spark for large-scale data processing', skills: ['Apache Spark', 'PySpark'], resources: [{ name: 'Apache Spark with Python', type: 'Course', url: 'https://udemy.com' }] },
      { week: 8, title: 'Data Engineering', description: 'ETL pipelines, Airflow, data warehousing', skills: ['Data Engineering', 'Airflow', 'ETL'], resources: [{ name: 'Data Engineering Zoomcamp', type: 'Course', url: 'https://github.com/DataTalksClub/data-engineering-zoomcamp' }] },
      { week: 9, title: 'Real-time Analytics', description: 'Kafka, streaming data, real-time dashboards', skills: ['Real-time Analytics', 'Kafka'], resources: [{ name: 'Kafka for Beginners', type: 'Course', url: 'https://udemy.com' }] },
      { week: 10, title: 'Business Intelligence', description: 'Tableau, Power BI, dashboards, reporting', skills: ['Business Intelligence', 'Power BI', 'Tableau'], resources: [{ name: 'Tableau Desktop Specialist', type: 'Certification', url: 'https://tableau.com' }] },
      { week: 11, title: 'A/B Testing & Experimentation', description: 'Statistical testing, experiment design, metrics', skills: ['A/B Testing', 'Statistics'], resources: [{ name: 'Trustworthy Online Controlled Experiments', type: 'Article', url: 'https://experimentguide.com' }] },
      { week: 12, title: 'Capstone Project', description: 'End-to-end data science project with real dataset', skills: ['Portfolio', 'Project'], resources: [{ name: 'Kaggle Datasets', type: 'Practice', url: 'https://kaggle.com/datasets' }] }
    ]
  },
  'Cloud': {
    skillName: 'Cloud Computing',
    sector: 'Cloud',
    totalWeeks: 12,
    difficulty: 'Intermediate',
    prerequisites: ['Linux Basics', 'Networking', 'Programming'],
    outcomeJobs: ['Cloud Engineer', 'DevOps Engineer', 'Platform Engineer'],
    steps: [
      { week: 1, title: 'Cloud Fundamentals', description: 'IaaS, PaaS, SaaS, cloud providers overview', skills: ['Cloud Concepts', 'AWS'], resources: [{ name: 'AWS Cloud Practitioner', type: 'Certification', url: 'https://aws.amazon.com/training' }] },
      { week: 2, title: 'Linux & Networking', description: 'Linux admin, networking for cloud environments', skills: ['Linux', 'Networking'], resources: [{ name: 'Linux Fundamentals', type: 'Course', url: 'https://linux.org' }] },
      { week: 3, title: 'AWS Core Services', description: 'EC2, S3, VPC, IAM, RDS essentials', skills: ['AWS', 'EC2', 'S3', 'IAM'], resources: [{ name: 'AWS Free Tier Hands-on', type: 'Practice', url: 'https://aws.amazon.com/free' }] },
      { week: 4, title: 'Docker & Containers', description: 'Containerization, Dockerfile, Docker Compose', skills: ['Docker', 'Containers'], resources: [{ name: 'Docker Official Tutorial', type: 'Article', url: 'https://docs.docker.com/get-started' }] },
      { week: 5, title: 'Kubernetes', description: 'Container orchestration, pods, deployments, services', skills: ['Kubernetes', 'K8s'], resources: [{ name: 'Kubernetes the Hard Way', type: 'Article', url: 'https://github.com/kelseyhightower/kubernetes-the-hard-way' }] },
      { week: 6, title: 'Infrastructure as Code', description: 'Terraform, CloudFormation, Ansible', skills: ['Terraform', 'Infrastructure as Code', 'Ansible'], resources: [{ name: 'Terraform Getting Started', type: 'Article', url: 'https://developer.hashicorp.com/terraform/tutorials' }] },
      { week: 7, title: 'CI/CD Pipelines', description: 'Jenkins, GitHub Actions, GitLab CI, automated deployments', skills: ['CI/CD', 'Jenkins', 'GitHub Actions'], resources: [{ name: 'GitHub Actions Docs', type: 'Article', url: 'https://docs.github.com/en/actions' }] },
      { week: 8, title: 'Serverless Computing', description: 'AWS Lambda, API Gateway, event-driven architecture', skills: ['Serverless Computing', 'Lambda'], resources: [{ name: 'Serverless Framework', type: 'Article', url: 'https://www.serverless.com' }] },
      { week: 9, title: 'Cloud Security', description: 'Security groups, encryption, compliance, IAM best practices', skills: ['Cloud Security', 'IAM'], resources: [{ name: 'AWS Security Best Practices', type: 'Article', url: 'https://aws.amazon.com/security' }] },
      { week: 10, title: 'Monitoring & Observability', description: 'CloudWatch, Prometheus, Grafana, logging', skills: ['Monitoring', 'Prometheus', 'Grafana'], resources: [{ name: 'Prometheus & Grafana Setup', type: 'Article', url: 'https://prometheus.io/docs' }] },
      { week: 11, title: 'AWS Solutions Architect Prep', description: 'Architecture patterns, high availability, cost optimization', skills: ['AWS Solutions Architecture'], resources: [{ name: 'AWS Solutions Architect Associate', type: 'Certification', url: 'https://aws.amazon.com/certification' }] },
      { week: 12, title: 'Capstone: Deploy a Full App', description: 'Deploy a microservices app using all learned tools', skills: ['Portfolio', 'Microservices'], resources: [{ name: 'AWS Sample Projects', type: 'Project', url: 'https://aws.amazon.com/getting-started/hands-on' }] }
    ]
  },
  'Green Energy': {
    skillName: 'Green Energy',
    sector: 'Green Energy',
    totalWeeks: 12,
    difficulty: 'Beginner',
    prerequisites: ['Physics', 'Engineering Basics', 'Mathematics'],
    outcomeJobs: ['Solar Engineer', 'Energy Consultant', 'Smart Grid Specialist'],
    steps: [
      { week: 1, title: 'Energy Fundamentals', description: 'Types of energy, conversion, efficiency, units', skills: ['Energy Basics'], resources: [{ name: 'Energy Systems & Sustainability', type: 'Course', url: 'https://edx.org' }] },
      { week: 2, title: 'Solar Energy Basics', description: 'Photovoltaic effect, solar cell types, irradiance', skills: ['Solar PV Design'], resources: [{ name: 'Solar Energy Fundamentals (Duke)', type: 'Course', url: 'https://edx.org' }] },
      { week: 3, title: 'PV System Design', description: 'System sizing, component selection, layout design with PVsyst', skills: ['Solar PV Design', 'PVsyst'], resources: [{ name: 'PVsyst Tutorial', type: 'Video', url: 'https://youtube.com' }] },
      { week: 4, title: 'Wind Energy', description: 'Wind turbine types, Betz limit, site assessment', skills: ['Wind Energy Engineering'], resources: [{ name: 'Wind Energy Science', type: 'Course', url: 'https://edx.org' }] },
      { week: 5, title: 'Energy Storage Systems', description: 'Battery technologies, grid storage, inverters', skills: ['Energy Storage Systems'], resources: [{ name: 'Battery Storage for Renewables', type: 'Course', url: 'https://coursera.org' }] },
      { week: 6, title: 'Smart Grid Technology', description: 'Grid modernization, IoT sensors, demand response', skills: ['Smart Grid Technology'], resources: [{ name: 'Smart Grid Fundamentals', type: 'Course', url: 'https://coursera.org' }] },
      { week: 7, title: 'Carbon Accounting', description: 'GHG protocols, LCA, carbon footprint analysis', skills: ['Carbon Footprint Analysis'], resources: [{ name: 'Carbon Accounting Basics', type: 'Course', url: 'https://edx.org' }] },
      { week: 8, title: 'Energy Modeling with MATLAB', description: 'Simulation of energy systems, optimization', skills: ['MATLAB', 'Energy Modeling'], resources: [{ name: 'MATLAB for Engineers', type: 'Course', url: 'https://mathworks.com/learn' }] },
      { week: 9, title: 'AutoCAD for Energy Projects', description: 'Technical drawings, site plans, electrical layouts', skills: ['AutoCAD'], resources: [{ name: 'AutoCAD Fundamentals', type: 'Course', url: 'https://autodesk.com/certification' }] },
      { week: 10, title: 'Project Management', description: 'Energy project planning, EPC contracts, regulations', skills: ['Project Management'], resources: [{ name: 'PMP Basics', type: 'Course', url: 'https://pmi.org' }] },
      { week: 11, title: 'Policy & Economics', description: 'Renewable energy incentives, ROI, IRR, financing', skills: ['Energy Economics'], resources: [{ name: 'Renewable Energy Finance', type: 'Course', url: 'https://coursera.org' }] },
      { week: 12, title: 'Capstone Project', description: 'Design a solar + storage microgrid for a community', skills: ['Portfolio', 'Project'], resources: [{ name: 'NREL Tools', type: 'Practice', url: 'https://nrel.gov/analysis/tools.html' }] }
    ]
  }
};

// GET all roadmaps
router.get('/', async (req, res) => {
  try {
    const roadmaps = await Roadmap.find().select('skillName sector totalWeeks difficulty outcomeJobs');
    res.json({ success: true, data: roadmaps });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET roadmap by skill name (from DB or templates)
router.get('/:skillName', async (req, res) => {
  try {
    const { skillName } = req.params;

    // Check DB first
    let roadmap = await Roadmap.findOne({ skillName: { $regex: new RegExp(skillName, 'i') } });

    // Fallback to templates
    if (!roadmap) {
      const template = Object.values(ROADMAP_TEMPLATES).find(t =>
        t.skillName.toLowerCase().includes(skillName.toLowerCase()) ||
        skillName.toLowerCase().includes(t.sector.toLowerCase())
      );
      if (template) return res.json({ success: true, data: template, source: 'template' });
      return res.status(404).json({ success: false, error: 'Roadmap not found' });
    }

    res.json({ success: true, data: roadmap, source: 'database' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET roadmap by sector
router.get('/sector/:sector', async (req, res) => {
  try {
    const { sector } = req.params;

    // Check templates first by sector
    const template = ROADMAP_TEMPLATES[sector] || Object.values(ROADMAP_TEMPLATES).find(t =>
      t.sector.toLowerCase() === sector.toLowerCase()
    );
    if (template) return res.json({ success: true, data: template });

    const roadmap = await Roadmap.findOne({ sector: { $regex: new RegExp(sector, 'i') } });
    if (!roadmap) return res.status(404).json({ success: false, error: 'Roadmap not found for sector' });

    res.json({ success: true, data: roadmap });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;