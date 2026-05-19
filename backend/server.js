/**
 * Disaster Analysis & Resilience API Server
 * Node.js + Express backend for India Disaster Dataset
 */

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── Load Dataset ─────────────────────────────────────────────────────────────
const DATA_PATH = path.join(__dirname, 'data', 'disasters.json');

function loadData() {
  try {
    const raw = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error loading dataset:', err);
    return [];
  }
}

// ─── Helper: Count disasters by type ──────────────────────────────────────────
function countByType(records) {
  const counts = {};
  records.forEach(r => {
    counts[r.disaster] = (counts[r.disaster] || 0) + 1;
  });
  return counts;
}

// ─── Helper: Calculate percentages ────────────────────────────────────────────
function calcPercentages(counts) {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const result = {};
  for (const [type, count] of Object.entries(counts)) {
    result[type] = {
      count,
      percentage: total > 0 ? parseFloat(((count / total) * 100).toFixed(1)) : 0
    };
  }
  return result;
}

// ─── Routes ───────────────────────────────────────────────────────────────────

/**
 * GET /api/states
 * Returns list of all unique states in the dataset
 */
app.get('/api/states', (req, res) => {
  const data = loadData();
  const states = [...new Set(data.map(r => r.state))].sort();
  res.json({ states });
});

/**
 * GET /api/state/:stateName
 * Returns full disaster analysis for a given state
 */
app.get('/api/state/:stateName', (req, res) => {
  const data = loadData();
  const stateName = decodeURIComponent(req.params.stateName);
  const records = data.filter(r => r.state.toLowerCase() === stateName.toLowerCase());

  if (records.length === 0) {
    return res.status(404).json({ error: `No data found for state: ${stateName}` });
  }

  const counts = countByType(records);
  const percentages = calcPercentages(counts);

  // Most frequent disaster
  const mostFrequent = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];

  // Year-wise trend
  const yearTrend = {};
  records.forEach(r => {
    if (!yearTrend[r.year]) yearTrend[r.year] = { total: 0, deaths: 0, affected: 0, disasters: {} };
    yearTrend[r.year].total++;
    yearTrend[r.year].deaths += r.deaths || 0;
    yearTrend[r.year].affected += r.affected || 0;
    yearTrend[r.year].disasters[r.disaster] = (yearTrend[r.year].disasters[r.disaster] || 0) + 1;
  });

  const yearTrendArray = Object.entries(yearTrend)
    .sort((a, b) => a[0] - b[0])
    .map(([year, data]) => ({ year: parseInt(year), ...data }));

  res.json({
    state: stateName,
    totalDisasters: records.length,
    totalDeaths: records.reduce((s, r) => s + (r.deaths || 0), 0),
    totalAffected: records.reduce((s, r) => s + (r.affected || 0), 0),
    mostFrequentDisaster: { name: mostFrequent[0], count: mostFrequent[1] },
    disasterDistribution: percentages,
    yearTrend: yearTrendArray,
    records
  });
});

/**
 * GET /api/dashboard
 * Returns overall India-wide summary statistics
 */
app.get('/api/dashboard', (req, res) => {
  const data = loadData();

  // National disaster count by type
  const nationalCounts = countByType(data);
  const nationalPercentages = calcPercentages(nationalCounts);

  // Top affected states by total disaster records
  const stateCounts = {};
  const stateDeaths = {};
  const stateAffected = {};
  data.forEach(r => {
    stateCounts[r.state] = (stateCounts[r.state] || 0) + 1;
    stateDeaths[r.state] = (stateDeaths[r.state] || 0) + (r.deaths || 0);
    stateAffected[r.state] = (stateAffected[r.state] || 0) + (r.affected || 0);
  });

  const topStates = Object.entries(stateCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([state, count]) => ({
      state,
      count,
      deaths: stateDeaths[state] || 0,
      affected: stateAffected[state] || 0
    }));

  // Year-wise national trend
  const yearTrend = {};
  data.forEach(r => {
    if (!yearTrend[r.year]) yearTrend[r.year] = { year: r.year, total: 0, deaths: 0, affected: 0 };
    yearTrend[r.year].total++;
    yearTrend[r.year].deaths += r.deaths || 0;
    yearTrend[r.year].affected += r.affected || 0;
  });

  const yearTrendArray = Object.values(yearTrend).sort((a, b) => a.year - b.year);

  // State-wise summary for map
  const stateMap = {};
  data.forEach(r => {
    if (!stateMap[r.state]) {
      stateMap[r.state] = { state: r.state, total: 0, deaths: 0, affected: 0, types: {} };
    }
    stateMap[r.state].total++;
    stateMap[r.state].deaths += r.deaths || 0;
    stateMap[r.state].affected += r.affected || 0;
    stateMap[r.state].types[r.disaster] = (stateMap[r.state].types[r.disaster] || 0) + 1;
  });

  // Add most common disaster per state
  const stateMapWithMost = Object.values(stateMap).map(s => {
    const mostCommon = Object.entries(s.types).sort((a, b) => b[1] - a[1])[0];
    return { ...s, mostCommon: mostCommon ? mostCommon[0] : 'N/A' };
  });

  res.json({
    totalDisasters: data.length,
    totalDeaths: data.reduce((s, r) => s + (r.deaths || 0), 0),
    totalAffected: data.reduce((s, r) => s + (r.affected || 0), 0),
    totalStates: Object.keys(stateCounts).length,
    nationalDisasterDistribution: nationalPercentages,
    topAffectedStates: topStates,
    yearTrend: yearTrendArray,
    stateMap: stateMapWithMost
  });
});

/**
 * GET /api/compare?states=Gujarat,Kerala,Bihar
 * Returns comparison data for multiple states
 */
app.get('/api/compare', (req, res) => {
  const data = loadData();
  const statesQuery = req.query.states || '';
  const stateList = statesQuery.split(',').map(s => s.trim()).filter(Boolean);

  if (stateList.length === 0) {
    return res.status(400).json({ error: 'Please provide states query parameter' });
  }

  const comparison = stateList.map(stateName => {
    const records = data.filter(r => r.state.toLowerCase() === stateName.toLowerCase());
    const counts = countByType(records);
    const mostFrequent = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    return {
      state: stateName,
      totalDisasters: records.length,
      totalDeaths: records.reduce((s, r) => s + (r.deaths || 0), 0),
      totalAffected: records.reduce((s, r) => s + (r.affected || 0), 0),
      mostCommon: mostFrequent ? mostFrequent[0] : 'N/A',
      disasterCounts: counts
    };
  });

  res.json({ comparison });
});

// ─── Health Check ──────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Disaster API is running', timestamp: new Date() });
});

// ─── Export for Vercel Serverless ─────────────────────────────────────────────
module.exports = app;

// ─── Start Server (local dev only) ────────────────────────────────────────────
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`✅ Disaster API Server running on http://localhost:${PORT}`);
    console.log(`📊 Dataset loaded: ${loadData().length} records`);
  });
}
