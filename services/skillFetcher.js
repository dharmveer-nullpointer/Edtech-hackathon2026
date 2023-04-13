const axios = require('axios');
const Skill = require('../models/Skill');
const Job   = require('../models/Job');

const SKILL_MAP = {
  'machine learning':       { name: 'Machine Learning',       category: 'AI/ML' },
  'deep learning':          { name: 'Deep Learning',          category: 'AI/ML' },
  'tensorflow':             { name: 'TensorFlow',             category: 'AI/ML' },
  'pytorch':                { name: 'PyTorch',                category: 'AI/ML' },
  'llm':                    { name: 'Large Language Models',  category: 'AI/ML' },
  'large language model':   { name: 'Large Language Models',  category: 'AI/ML' },
  'generative ai':          { name: 'Generative AI',          category: 'AI/ML' },
  'genai':                  { name: 'Generative AI',          category: 'AI/ML' },
  'prompt engineering':     { name: 'Prompt Engineering',     category: 'AI/ML' },
  'mlops':                  { name: 'MLOps',                  category: 'AI/ML' },
  'computer vision':        { name: 'Computer Vision',        category: 'AI/ML' },
  'nlp':                    { name: 'NLP',                    category: 'AI/ML' },
  'natural language':       { name: 'NLP',                    category: 'AI/ML' },
  'hugging face':           { name: 'Hugging Face',           category: 'AI/ML' },
  'langchain':              { name: 'LangChain',              category: 'AI/ML' },
  'rag':                    { name: 'RAG',                    category: 'AI/ML' },
  'openai':                 { name: 'OpenAI API',             category: 'AI/ML' },
  'vector database':        { name: 'Vector Databases',       category: 'AI/ML' },
  'fine-tuning':            { name: 'Model Fine-tuning',      category: 'AI/ML' },
  'scikit':                 { name: 'Scikit-learn',           category: 'AI/ML' },
  'xgboost':                { name: 'XGBoost',                category: 'AI/ML' },
  'cybersecurity':          { name: 'Cybersecurity',          category: 'Cybersecurity' },
  'penetration testing':    { name: 'Penetration Testing',    category: 'Cybersecurity' },
  'pentest':                { name: 'Penetration Testing',    category: 'Cybersecurity' },
  'zero trust':             { name: 'Zero Trust Security',    category: 'Cybersecurity' },
  'cloud security':         { name: 'Cloud Security',         category: 'Cybersecurity' },
  'siem':                   { name: 'SIEM & SOC',             category: 'Cybersecurity' },
  'threat intelligence':    { name: 'Threat Intelligence',    category: 'Cybersecurity' },
  'incident response':      { name: 'Incident Response',      category: 'Cybersecurity' },
  'devsecops':              { name: 'DevSecOps',              category: 'Cybersecurity' },
  'data engineering':       { name: 'Data Engineering',       category: 'Data Science' },
  'apache spark':           { name: 'Apache Spark',           category: 'Data Science' },
  'pyspark':                { name: 'Apache Spark',           category: 'Data Science' },
  'kafka':                  { name: 'Apache Kafka',           category: 'Data Science' },
  'dbt':                    { name: 'dbt',                    category: 'Data Science' },
  'airflow':                { name: 'Apache Airflow',         category: 'Data Science' },
  'tableau':                { name: 'Tableau',                category: 'Data Science' },
  'power bi':               { name: 'Power BI',               category: 'Data Science' },
  'snowflake':              { name: 'Snowflake',              category: 'Data Science' },
  'databricks':             { name: 'Databricks',             category: 'Data Science' },
  'kubernetes':             { name: 'Kubernetes',             category: 'Cloud' },
  'k8s':                    { name: 'Kubernetes',             category: 'Cloud' },
  'docker':                 { name: 'Docker',                 category: 'Cloud' },
  'terraform':              { name: 'Terraform',              category: 'Cloud' },
  'aws':                    { name: 'AWS',                    category: 'Cloud' },
  'amazon web services':    { name: 'AWS',                    category: 'Cloud' },
  'azure':                  { name: 'Azure',                  category: 'Cloud' },
  'gcp':                    { name: 'GCP',                    category: 'Cloud' },
  'google cloud':           { name: 'GCP',                    category: 'Cloud' },
  'serverless':             { name: 'Serverless Computing',   category: 'Cloud' },
  'infrastructure as code': { name: 'Infrastructure as Code', category: 'Cloud' },
  'devops':                 { name: 'DevOps',                 category: 'Cloud' },
  'ci/cd':                  { name: 'CI/CD',                  category: 'Cloud' },
  'helm':                   { name: 'Helm',                   category: 'Cloud' },
  'ansible':                { name: 'Ansible',                category: 'Cloud' },
  'solar':                  { name: 'Solar PV Design',        category: 'Green Energy' },
  'renewable energy':       { name: 'Renewable Energy',       category: 'Green Energy' },
  'energy storage':         { name: 'Energy Storage Systems', category: 'Green Energy' },
  'smart grid':             { name: 'Smart Grid Technology',  category: 'Green Energy' },
  'carbon footprint':       { name: 'Carbon Footprint Analysis', category: 'Green Energy' },
  'sustainability':         { name: 'Sustainability',         category: 'Green Energy' },
  'react':                  { name: 'React',                  category: 'Web Dev' },
  'next.js':                { name: 'Next.js',                category: 'Web Dev' },
  'node.js':                { name: 'Node.js',                category: 'Web Dev' },
  'typescript':             { name: 'TypeScript',             category: 'Web Dev' },
  'graphql':                { name: 'GraphQL',                category: 'Web Dev' },
  'python':                 { name: 'Python',                 category: 'Data Science' },
  'sql':                    { name: 'SQL',                    category: 'Data Science' },
  'linux':                  { name: 'Linux',                  category: 'Cloud' },
};

function extractSkills(text) {
  if (!text) return [];
  const lower = text.toLowerCase();
  const found = new Map();
  for (const [kw, meta] of Object.entries(SKILL_MAP)) {
    if (lower.includes(kw)) {
      if (!found.has(meta.name)) found.set(meta.name, { ...meta, count: 0 });
      found.get(meta.name).count++;
    }
  }
  return [...found.values()];
}

async function fetchRemotive(log) {
  log('🌐 Remotive: connecting...');
  const cats = [
    { cat: 'software-dev',    sector: 'Web Dev' },
    { cat: 'data',            sector: 'Data Science' },
    { cat: 'devops-sysadmin', sector: 'Cloud' },
    { cat: 'security',        sector: 'Cybersecurity' },
  ];
  const jobs = [];
  for (const { cat, sector } of cats) {
    try {
      const res = await axios.get('https://remotive.com/api/remote-jobs', {
        params: { category: cat, limit: 50 },
        timeout: 12000,
        headers: { 'User-Agent': 'SkillBridgeApp/1.0' }
      });
      const list = res.data?.jobs || [];
      log(`  ✓ Remotive [${cat}]: ${list.length} jobs`);
      for (const j of list) {
        jobs.push({
          title: j.title, company: j.company_name, sector,
          skills: extractSkills(`${j.title} ${j.description || ''} ${(j.tags||[]).join(' ')}`),
          source: 'remotive'
        });
      }
    } catch (e) {
      log(`  ⚠ Remotive [${cat}]: ${e.message}`, 'warn');
    }
  }
  log(`✅ Remotive: ${jobs.length} jobs`);
  return jobs;
}

async function fetchAdzuna(log) {
  const ID = process.env.ADZUNA_APP_ID, KEY = process.env.ADZUNA_APP_KEY;
  if (!ID || ID === 'your_adzuna_app_id_here') {
    log('⚠ Adzuna: No key → skipping. Free at developer.adzuna.com', 'warn');
    return [];
  }
  log('🌐 Adzuna: connecting...');
  const queries = [
    { q: 'machine learning', sector: 'AI/ML' },
    { q: 'data engineer',    sector: 'Data Science' },
    { q: 'cybersecurity',    sector: 'Cybersecurity' },
    { q: 'cloud devops',     sector: 'Cloud' },
    { q: 'renewable energy', sector: 'Green Energy' },
  ];
  const jobs = [];
  for (const { q, sector } of queries) {
    try {
      const res = await axios.get(`https://api.adzuna.com/v1/api/jobs/in/search/1`, {
        params: { app_id: ID, app_key: KEY, results_per_page: 20, what: q, 'content-type': 'application/json' },
        timeout: 10000
      });
      const list = res.data?.results || [];
      log(`  ✓ Adzuna [${q}]: ${list.length} jobs`);
      for (const j of list) {
        jobs.push({ title: j.title, company: j.company?.display_name, sector, skills: extractSkills(`${j.title} ${j.description||''}`), source: 'adzuna' });
      }
    } catch (e) { log(`  ⚠ Adzuna [${q}]: ${e.message}`, 'warn'); }
  }
  log(`✅ Adzuna: ${jobs.length} jobs`);
  return jobs;
}

async function fetchJSearch(log) {
  const KEY = process.env.RAPIDAPI_KEY;
  if (!KEY || KEY === 'your_rapidapi_key_here') {
    log('⚠ JSearch: No RAPIDAPI_KEY → skipping. Free at rapidapi.com/jsearch', 'warn');
    return [];
  }
  log('🌐 JSearch (LinkedIn + Indeed): connecting...');
  const queries = [
    { q: 'AI machine learning engineer', sector: 'AI/ML' },
    { q: 'data scientist data engineer', sector: 'Data Science' },
    { q: 'cybersecurity cloud security', sector: 'Cybersecurity' },
    { q: 'cloud engineer kubernetes',    sector: 'Cloud' },
    { q: 'solar renewable energy',       sector: 'Green Energy' },
  ];
  const jobs = [];
  for (const { q, sector } of queries) {
    try {
      const res = await axios.get('https://jsearch.p.rapidapi.com/search', {
        params: { query: q, num_pages: '1', date_posted: 'month' },
        headers: { 'X-RapidAPI-Key': KEY, 'X-RapidAPI-Host': 'jsearch.p.rapidapi.com' },
        timeout: 12000
      });
      const list = res.data?.data || [];
      log(`  ✓ JSearch [${q}]: ${list.length} jobs`);
      for (const j of list) {
        const text = [j.job_title, j.job_description||'', ...(j.job_required_skills||[])].join(' ');
        jobs.push({ title: j.job_title, company: j.employer_name, sector, skills: extractSkills(text), source: 'jsearch' });
      }
    } catch (e) { log(`  ⚠ JSearch [${q}]: ${e.message}`, 'warn'); }
  }
  log(`✅ JSearch: ${jobs.length} jobs`);
  return jobs;
}

async function fetchSerpTrends(log) {
  const KEY = process.env.SERPAPI_KEY;
  if (!KEY || KEY === 'your_serpapi_key_here') {
    log('⚠ SerpAPI: No key → no Google Trends. Free 100/mo at serpapi.com', 'warn');
    return {};
  }
  log('🌐 SerpAPI Google Trends: connecting...');
  const keywords = ['machine learning','kubernetes','cybersecurity','data engineering','generative AI','MLOps','LangChain','cloud security'];
  const scores = {};
  try {
    const res = await axios.get('https://serpapi.com/search', {
      params: { engine: 'google_trends', q: keywords.join(','), data_type: 'TIMESERIES', api_key: KEY, date: 'today 3-m' },
      timeout: 12000
    });
    const timeline = res.data?.interest_over_time?.timeline_data || [];
    keywords.forEach((kw, i) => {
      let total = 0, count = 0;
      timeline.forEach(pt => { const v = pt.values?.[i]?.extracted_value; if (v !== undefined) { total += v; count++; } });
      scores[kw.toLowerCase()] = count > 0 ? Math.round(total / count) : 0;
    });
    log(`✅ Google Trends: ${Object.keys(scores).length} keywords tracked`);
  } catch(e) { log(`⚠ SerpAPI: ${e.message}`, 'warn'); }
  return scores;
}

async function updateDatabase(allJobs, trendScores, log) {
  const freq = new Map();
  for (const job of allJobs) {
    for (const skill of (job.skills || [])) {
      if (!freq.has(skill.name)) freq.set(skill.name, { category: skill.category, jobCount: 0, sources: new Set() });
      freq.get(skill.name).jobCount++;
      freq.get(skill.name).sources.add(job.source);
    }
  }
  const total = Math.max(allJobs.length, 1);
  log(`\n📊 Processing ${freq.size} unique skills from ${total} jobs...`);
  let updated = 0, created = 0;
  for (const [name, data] of freq) {
    const freqScore   = Math.min(100, Math.round((data.jobCount / total) * 350));
    const trend       = trendScores[name.toLowerCase()] || 0;
    const demandScore = Math.min(100, Math.round(freqScore * 0.75 + trend * 0.25));
    const growthRate  = Math.min(200, data.jobCount * 3);
    const trending    = data.jobCount >= 4 || trend > 60;
    try {
      const existing = await Skill.findOne({ name });
      if (existing) {
        existing.demandScore = demandScore;
        existing.trending    = trending;
        existing.growthRate  = growthRate;
        existing.tags        = [...data.sources];
        await existing.save();
        updated++;
      } else {
        await Skill.create({ name, category: data.category, demandScore, supplyScore: Math.max(10, demandScore - 30), trending, growthRate, avgSalaryBoost: Math.round(demandScore * 0.4), tags: [...data.sources] });
        created++;
      }
    } catch(e) {}
  }
  try {
    await Job.deleteMany({ source: { $in: ['remotive','adzuna','jsearch'] } });
    let saved = 0;
    for (const j of allJobs.slice(0, 300)) {
      try {
        await Job.create({ title: j.title||'Unknown', company: j.company||'Various', sector: j.sector||'Other', requiredSkills: j.skills.map(s => s.name), openings: 1, experience: 'Mid', isActive: true, source: j.source });
        saved++;
      } catch(e) {}
    }
    log(`✅ Jobs saved: ${saved}`);
  } catch(e) { log(`⚠ Job save error: ${e.message}`, 'warn'); }
  log(`✅ Skills: ${updated} updated, ${created} new`);
  return { updated, created, uniqueSkills: freq.size };
}

async function runSkillFetch(logFn) {
  const logs = [];
  const log = (msg, type = 'info') => {
    console.log(msg);
    logs.push({ msg, type, time: new Date().toISOString() });
    if (logFn) logFn(msg, type);
  };
  const start = Date.now();
  log('🚀 SkillBridge live fetch starting...');
  try {
    const [remotiveJobs, adzunaJobs, jsearchJobs, trendScores] = await Promise.all([
      fetchRemotive(log), fetchAdzuna(log), fetchJSearch(log), fetchSerpTrends(log),
    ]);
    const allJobs = [...remotiveJobs, ...adzunaJobs, ...jsearchJobs];
    log(`\n📦 Total jobs collected: ${allJobs.length}`);
    if (allJobs.length === 0) log('⚠ No jobs fetched. Check network/API keys.', 'warn');
    const dbStats = await updateDatabase(allJobs, trendScores, log);
    const elapsed = ((Date.now() - start) / 1000).toFixed(1);
    const result = {
      success: true, timestamp: new Date().toISOString(), elapsed: elapsed + 's',
      sources: { remotive: remotiveJobs.length, adzuna: adzunaJobs.length, jsearch: jsearchJobs.length, googleTrends: Object.keys(trendScores).length },
      db: { ...dbStats, jobsSaved: allJobs.length }, logs
    };
    log(`\n🎉 Done in ${elapsed}s`);
    return result;
  } catch (err) {
    log(`❌ Fatal: ${err.message}`, 'error');
    return { success: false, error: err.message, logs };
  }
}

module.exports = { runSkillFetch };