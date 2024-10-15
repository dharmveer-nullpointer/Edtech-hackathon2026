const express = require('express');
const router = express.Router();
const Progress = require('../models/Progress');

// Skill topic sheets (checklist content per skill)
const SKILL_TOPICS = {
  'Machine Learning': [
    { name: 'Python Fundamentals', subtopics: ['Variables & Data Types', 'Functions & Classes', 'File Handling', 'NumPy Arrays', 'Pandas DataFrames'] },
    { name: 'Statistics & Math', subtopics: ['Mean, Median, Mode', 'Standard Deviation', 'Probability Distributions', 'Hypothesis Testing', 'Linear Algebra Basics'] },
    { name: 'Data Preprocessing', subtopics: ['Handling Missing Values', 'Feature Scaling', 'Encoding Categorical Data', 'Train/Test Split', 'Data Pipelines'] },
    { name: 'Supervised Learning', subtopics: ['Linear Regression', 'Logistic Regression', 'Decision Trees', 'Random Forest', 'SVM'] },
    { name: 'Model Evaluation', subtopics: ['Accuracy, Precision, Recall', 'F1 Score', 'ROC-AUC Curve', 'Cross-Validation', 'Confusion Matrix'] },
    { name: 'Deep Learning', subtopics: ['Neural Network Architecture', 'Activation Functions', 'Backpropagation', 'TensorFlow Basics', 'Keras Sequential API'] },
    { name: 'NLP Basics', subtopics: ['Text Preprocessing', 'Word Embeddings', 'BERT Introduction', 'Transformers Overview', 'Sentiment Analysis'] },
    { name: 'MLOps', subtopics: ['Model Versioning', 'Docker for ML', 'REST API with Flask', 'CI/CD for ML', 'Model Monitoring'] }
  ],
  'Cybersecurity': [
    { name: 'Networking Basics', subtopics: ['OSI Model', 'TCP/IP Stack', 'DNS & HTTP/HTTPS', 'Subnetting', 'Packet Analysis with Wireshark'] },
    { name: 'Linux Security', subtopics: ['File Permissions', 'User Management', 'Bash Scripting', 'Log Analysis', 'Process Monitoring'] },
    { name: 'Threat Intelligence', subtopics: ['Types of Malware', 'MITRE ATT&CK', 'Social Engineering', 'Phishing Detection', 'Dark Web Monitoring'] },
    { name: 'Penetration Testing', subtopics: ['Reconnaissance (Nmap)', 'Vulnerability Scanning', 'Exploitation Basics', 'Post-Exploitation', 'Report Writing'] },
    { name: 'Web Security', subtopics: ['OWASP Top 10', 'SQL Injection', 'XSS Attacks', 'CSRF Prevention', 'Burp Suite Basics'] },
    { name: 'Cloud Security', subtopics: ['IAM Best Practices', 'Security Groups', 'Encryption at Rest', 'CloudTrail Logging', 'Zero Trust Principles'] },
    { name: 'SIEM & SOC', subtopics: ['Log Collection', 'Alert Triage', 'Splunk Basics', 'Incident Response Process', 'Playbook Creation'] },
    { name: 'Certifications', subtopics: ['CompTIA Security+ Topics', 'CEH Domains', 'CISSP Overview', 'Practice Labs (TryHackMe)', 'CTF Challenges'] }
  ],
  'Data Science': [
    { name: 'Python for Data Science', subtopics: ['Jupyter Notebooks', 'Pandas Basics', 'NumPy Operations', 'Data Visualization (Matplotlib)', 'Seaborn Plots'] },
    { name: 'Statistics', subtopics: ['Descriptive Statistics', 'Inferential Statistics', 'Bayesian Thinking', 'A/B Testing', 'Regression Analysis'] },
    { name: 'SQL & Databases', subtopics: ['SELECT Queries', 'JOINs', 'Aggregations & GROUP BY', 'Window Functions', 'Query Optimization'] },
    { name: 'Machine Learning', subtopics: ['Feature Engineering', 'Model Selection', 'Hyperparameter Tuning', 'Ensemble Methods', 'Model Deployment'] },
    { name: 'Big Data', subtopics: ['Apache Spark Basics', 'PySpark DataFrame API', 'Kafka Fundamentals', 'Hadoop Overview', 'Data Lake Concepts'] },
    { name: 'Data Engineering', subtopics: ['ETL Pipeline Design', 'Apache Airflow DAGs', 'Data Warehousing (dbt)', 'Data Quality Checks', 'Orchestration Tools'] },
    { name: 'Business Intelligence', subtopics: ['Tableau Basics', 'Power BI Reports', 'Dashboard Design', 'KPI Definition', 'Storytelling with Data'] },
    { name: 'Real-time Analytics', subtopics: ['Streaming vs Batch', 'Kafka Streams', 'Real-time Dashboards', 'Event-driven Architecture', 'Latency Optimization'] }
  ],
  'Cloud': [
    { name: 'Cloud Concepts', subtopics: ['IaaS vs PaaS vs SaaS', 'Cloud Providers Overview', 'Shared Responsibility Model', 'Cloud Economics', 'Multi-cloud Strategy'] },
    { name: 'AWS Core Services', subtopics: ['EC2 Instances', 'S3 Storage', 'VPC Networking', 'IAM Roles & Policies', 'RDS Databases'] },
    { name: 'Docker', subtopics: ['Dockerfile Syntax', 'Image Building', 'Container Networking', 'Docker Compose', 'Registry & Push/Pull'] },
    { name: 'Kubernetes', subtopics: ['Pods & Deployments', 'Services & Ingress', 'ConfigMaps & Secrets', 'Helm Charts', 'Cluster Autoscaling'] },
    { name: 'Infrastructure as Code', subtopics: ['Terraform Basics', 'HCL Syntax', 'State Management', 'Modules & Variables', 'Ansible Playbooks'] },
    { name: 'CI/CD', subtopics: ['GitHub Actions Workflow', 'Jenkins Pipeline', 'Automated Testing', 'Blue-Green Deployment', 'Feature Flags'] },
    { name: 'Cloud Security', subtopics: ['IAM Best Practices', 'Security Groups', 'Secrets Management', 'CloudTrail & Logging', 'Compliance Frameworks'] },
    { name: 'Monitoring', subtopics: ['CloudWatch Alarms', 'Prometheus Setup', 'Grafana Dashboards', 'Distributed Tracing', 'SLOs & SLAs'] }
  ],
  'Green Energy': [
    { name: 'Solar Energy Fundamentals', subtopics: ['Photovoltaic Effect', 'Solar Cell Types', 'Solar Irradiance', 'Panel Efficiency', 'Temperature Coefficients'] },
    { name: 'PV System Design', subtopics: ['System Sizing', 'String Configuration', 'Inverter Selection', 'PVsyst Simulation', 'Safety Standards'] },
    { name: 'Wind Energy', subtopics: ['Wind Turbine Types', 'Betz Limit', 'Wind Site Assessment', 'Capacity Factor', 'Grid Integration'] },
    { name: 'Energy Storage', subtopics: ['Battery Chemistry Basics', 'Li-ion vs LFP', 'State of Charge', 'BMS Systems', 'Grid-scale Storage'] },
    { name: 'Smart Grid', subtopics: ['Smart Meters', 'Demand Response', 'SCADA Systems', 'Grid Stability', 'EV Integration'] },
    { name: 'Carbon Accounting', subtopics: ['GHG Protocol Basics', 'Scope 1, 2, 3 Emissions', 'Life Cycle Assessment', 'Carbon Credits', 'Net Zero Pathways'] },
    { name: 'Engineering Tools', subtopics: ['AutoCAD Drawings', 'MATLAB Simulations', 'Energy Modeling Software', 'Load Flow Analysis', 'Technical Reporting'] },
    { name: 'Project Management', subtopics: ['EPC Contracts', 'Feasibility Studies', 'ROI & IRR Calculations', 'Regulatory Approvals', 'O&M Planning'] }
  ]
};

// GET topics for a skill (checklist sheet)
router.get('/topics/:skillName', async (req, res) => {
  try {
    const { skillName } = req.params;
    const key = Object.keys(SKILL_TOPICS).find(k =>
      k.toLowerCase().includes(skillName.toLowerCase()) ||
      skillName.toLowerCase().includes(k.toLowerCase())
    );
    if (!key) return res.status(404).json({ success: false, error: 'No topic sheet found for this skill' });
    res.json({ success: true, skillName: key, data: SKILL_TOPICS[key] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET user progress
router.get('/:userId/:skillName', async (req, res) => {
  try {
    const { userId, skillName } = req.params;
    let progress = await Progress.findOne({ userId, skillName: { $regex: new RegExp(skillName, 'i') } });

    if (!progress) {
      // Initialize from template
      const key = Object.keys(SKILL_TOPICS).find(k =>
        k.toLowerCase().includes(skillName.toLowerCase()) ||
        skillName.toLowerCase().includes(k.toLowerCase())
      );
      if (!key) return res.status(404).json({ success: false, error: 'Skill not found' });

      const sector = { 'Machine Learning': 'AI/ML', 'Cybersecurity': 'Cybersecurity', 'Data Science': 'Data Science', 'Cloud': 'Cloud', 'Green Energy': 'Green Energy' }[key] || 'Other';
      progress = new Progress({
        userId,
        skillName: key,
        sector,
        topics: SKILL_TOPICS[key].map(topic => ({
          name: topic.name,
          subtopics: topic.subtopics.map(sub => ({ name: sub, completed: false }))
        }))
      });
      await progress.save();
    }

    res.json({ success: true, data: progress });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// PUT toggle subtopic completion
router.put('/:userId/:skillName/toggle', async (req, res) => {
  try {
    const { userId, skillName } = req.params;
    const { topicName, subtopicName, completed } = req.body;

    let progress = await Progress.findOne({ userId, skillName: { $regex: new RegExp(skillName, 'i') } });
    if (!progress) return res.status(404).json({ success: false, error: 'Progress not found. Initialize first.' });

    const topic = progress.topics.find(t => t.name === topicName);
    if (!topic) return res.status(404).json({ success: false, error: 'Topic not found' });

    const subtopic = topic.subtopics.find(s => s.name === subtopicName);
    if (!subtopic) return res.status(404).json({ success: false, error: 'Subtopic not found' });

    subtopic.completed = completed;
    subtopic.completedAt = completed ? new Date() : null;

    // Auto-complete topic if all subtopics done
    topic.completed = topic.subtopics.every(s => s.completed);
    topic.completedAt = topic.completed ? new Date() : null;

    await progress.save();

    res.json({
      success: true,
      data: {
        percentComplete: progress.percentComplete,
        completedTopics: progress.completedTopics,
        totalTopics: progress.totalTopics,
        progress
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET all skills progress for a user
router.get('/summary/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const allProgress = await Progress.find({ userId }).select('skillName sector percentComplete completedTopics totalTopics lastUpdated');
    res.json({ success: true, data: allProgress });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;