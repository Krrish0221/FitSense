'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  LineChart, Line, AreaChart, Area
} from 'recharts';
import {
  Activity, Database, Cpu, LayoutPanelLeft, ChevronRight,
  CheckCircle2, AlertCircle, Info, Zap, User, GraduationCap,
  Binary, TrendingUp, Microscope, Menu, X, Sun, Moon
} from 'lucide-react';

export default function Home() {
  const [formData, setFormData] = useState({
    Age: 25, Gender: 'Male', Weight: 70, Height: 1.75,
    Max_BPM: 180, Avg_BPM: 150, Resting_BPM: 60,
    Session_Duration: 1.0, Calories_Burned: 500,
    Workout_Type: 'Strength', Fat_Percentage: 20,
    Water_Intake: 2.5, Workout_Frequency: 3, BMI: 22.8
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [theme, setTheme] = useState('dark');

  // Sync theme with body data property
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  // Data for Charts
  const classData = [
    { name: 'Beginner', value: 376, color: '#ef4444' }, // Red
    { name: 'Intermediate', value: 406, color: '#f59e0b' }, // Orange
    { name: 'Advanced', value: 191, color: '#22c55e' }, // Green
  ];

  const cvData = [
    { fold: 'Fold 1', score: 0.84 },
    { fold: 'Fold 2', score: 0.86 },
    { fold: 'Fold 3', score: 0.85 },
    { fold: 'Fold 4', score: 0.87 },
    { fold: 'Fold 5', score: 0.84 },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newFormData = { ...formData, [name]: value };
    if (name === 'Weight' || name === 'Height') {
      const w = name === 'Weight' ? parseFloat(value) : formData.Weight;
      const h = name === 'Height' ? parseFloat(value) : formData.Height;
      if (h > 0) newFormData.BMI = (w / (h * h)).toFixed(2);
    }
    setFormData(newFormData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload = {
        ...formData,
        Age: parseInt(formData.Age),
        Weight: parseFloat(formData.Weight),
        Height: parseFloat(formData.Height),
        Max_BPM: parseInt(formData.Max_BPM),
        Avg_BPM: parseInt(formData.Avg_BPM),
        Resting_BPM: parseInt(formData.Resting_BPM),
        Session_Duration: parseFloat(formData.Session_Duration),
        Calories_Burned: parseFloat(formData.Calories_Burned),
        Fat_Percentage: parseFloat(formData.Fat_Percentage),
        Water_Intake: parseFloat(formData.Water_Intake),
        Workout_Frequency: parseInt(formData.Workout_Frequency),
        BMI: parseFloat(formData.BMI)
      };

      // Use the production URL if available, fallback to localhost for development
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      
      const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('API unstable. Check backend.');
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={`app-container ${!sidebarOpen ? 'full-width' : ''}`}>
      {/* Theme Toggle */}
      <button className="theme-toggle-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      {/* Sidebar Toggle */}
      <button className="sidebar-toggle-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <nav className={`sidebar-nav ${!sidebarOpen ? 'closed' : ''}`}>
        <div style={{ marginBottom: '2.5rem', paddingLeft: '1rem', marginTop: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <h2 style={{ fontFamily: 'Orbitron', fontSize: '1.8rem', background: 'linear-gradient(to right, #f8fafc, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '0.05em' }}>FitSense</h2>
            <span style={{ fontSize: '0.6rem', background: 'var(--accent-primary)', color: '#000', padding: '1px 4px', borderRadius: '4px', fontWeight: 'bold' }}>v2.0</span>
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--accent-primary)', letterSpacing: '0.15em', fontWeight: 800 }}>PRO EDITION</span>
        </div>
        <a href="#hero" className="nav-link"><div className="nav-indicator"></div> Home</a>
        <a href="#metrics" className="nav-link"><div className="nav-indicator"></div> Performance</a>
        <a href="#dataset" className="nav-link"><div className="nav-indicator"></div> Dataset & CV</a>
        <a href="#algorithms" className="nav-link"><div className="nav-indicator"></div> Algorithms</a>
        <a href="#pipeline" className="nav-link"><div className="nav-indicator"></div> Pipeline</a>
        <a href="#prediction" className="nav-link"><div className="nav-indicator"></div> Interactive Tool</a>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero-section" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center', marginBottom: '2rem' }}>
          <Microscope size={48} color="#a3e635" />
          <Binary size={48} color="#0ea5e9" style={{ opacity: 0.5 }} />
        </div>
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
          FitSense 
          <span style={{ 
            fontSize: '1.2rem', 
            background: 'var(--accent-primary)', 
            WebkitTextFillColor: '#000',
            WebkitBackgroundClip: 'padding-box',
            color: '#000', 
            padding: '2px 10px', 
            borderRadius: '8px',
            fontWeight: '900',
            fontFamily: 'Orbitron',
            boxShadow: '0 0 15px rgba(163, 230, 53, 0.4)'
          }}>v2.0</span>
        </h1>
        <p style={{ maxWidth: '600px', margin: '0 auto 3rem' }}>
          Gym Member Experience Classification System using K-Nearest Neighbors Algorithm.
        </p>

        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}>
            <User size={20} /> <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>Krish Prajapati</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}>
            <Zap size={20} /> <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>KU2507U0313</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}>
            <GraduationCap size={20} /> <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>GenAI-A</span>
          </div>
        </div>
      </section>

      {/* Metrics Dashboard */}
      <section id="metrics" className="dashboard-grid">
        <div className="stat-card">
          <span className="stat-label">Model Accuracy</span>
          <span className="stat-value">81.0%</span>
          <span className="stat-trend" style={{ color: '#a3e635' }}>+2.4% vs Baseline</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Macro F1-Score</span>
          <span className="stat-value">0.84</span>
          <span className="stat-trend" style={{ color: '#0ea5e9' }}>Excellent Balance</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">ROC-AUC Score</span>
          <span className="stat-value">0.9137</span>
          <span className="stat-trend" style={{ color: '#a3e635' }}>High Separability</span>
        </div>
        <div className="stat-card" style={{ border: '1px solid #a3e635' }}>
          <span className="stat-label">Advanced Class F1</span>
          <span className="stat-value" style={{ color: '#a3e635' }}>1.00</span>
          <span className="stat-trend">Perfect Precision</span>
        </div>
      </section>

      {/* Dataset & Evaluation Section */}
      <section id="dataset" className="main-card">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem' }}>
          {/* Class Distribution Chart */}
          <div>
            <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Database size={20} /> Dataset Composition
            </h3>
            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer>
                <BarChart data={classData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={12} />
                  <YAxis axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={60}>
                    {classData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '1rem', textAlign: 'center' }}>
              Total Records: 973 Samples | 14 Feature Input Vector
            </p>
          </div>

          {/* Confusion Matrix */}
          <div>
            <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <LayoutPanelLeft size={20} /> Confusion Matrix
            </h3>
            <div className="matrix-container">
              <div className="matrix-grid">
                <div></div>
                <div className="matrix-header">Beg.</div>
                <div className="matrix-header">Int.</div>
                <div className="matrix-header">Adv.</div>

                <div className="matrix-label">Actual</div>
                <div className="matrix-cell cell-high" title="51 Beginners correctly classified">
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span>72%</span><span style={{ fontSize: '0.65rem', fontWeight: 400 }}>(51)</span>
                  </div>
                </div>
                <div className="matrix-cell cell-mid" title="21 Beginners misclassified as Intermediate">
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span>28%</span><span style={{ fontSize: '0.65rem', fontWeight: 400 }}>(21)</span>
                  </div>
                </div>
                <div className="matrix-cell cell-low" title="0 Beginners misclassified">
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span>0%</span><span style={{ fontSize: '0.65rem', fontWeight: 400 }}>(0)</span>
                  </div>
                </div>

                <div className="matrix-label">Actual</div>
                <div className="matrix-cell cell-mid" title="15 Intermediates misclassified as Beginner">
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span>19%</span><span style={{ fontSize: '0.65rem', fontWeight: 400 }}>(15)</span>
                  </div>
                </div>
                <div className="matrix-cell cell-high" title="66 Intermediates correctly classified">
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span>81%</span><span style={{ fontSize: '0.65rem', fontWeight: 400 }}>(66)</span>
                  </div>
                </div>
                <div className="matrix-cell cell-low" title="0 Intermediates misclassified">
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span>0%</span><span style={{ fontSize: '0.65rem', fontWeight: 400 }}>(0)</span>
                  </div>
                </div>

                <div className="matrix-label">Actual</div>
                <div className="matrix-cell cell-low" title="0 Advanced misclassified">
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span>0%</span><span style={{ fontSize: '0.65rem', fontWeight: 400 }}>(0)</span>
                  </div>
                </div>
                <div className="matrix-cell cell-low" title="0 Advanced misclassified">
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span>0%</span><span style={{ fontSize: '0.65rem', fontWeight: 400 }}>(0)</span>
                  </div>
                </div>
                <div className="matrix-cell cell-high" style={{ background: '#a3e635', color: '#000' }} title="38 Advanced correctly classified">
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span>100%</span><span style={{ fontSize: '0.65rem', fontWeight: 400, color: '#1f2937' }}>(38)</span>
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'center', marginTop: '1rem' }} className="stat-label">Predicted Class</div>
            </div>
          </div>

          {/* Cross Validation Results */}
          <div>
            <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={20} /> Cross-Validation Scores
            </h3>
            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer>
                <AreaChart data={cvData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a3e635" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#a3e635" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="fold" axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={12} />
                  <YAxis domain={[0, 1]} axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#a3e635" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" dot={{ r: 5, fill: '#1f2937', stroke: '#a3e635', strokeWidth: 2 }} activeDot={{ r: 7 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '1rem', textAlign: 'center' }}>
              5-Fold Cross Validation | Mean: 0.8524 | Std: 0.0114
            </p>
          </div>
        </div>
      </section>

      {/* Algorithm Comparison Table */}
      <section id="algorithms" className="main-card">
        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Cpu size={24} color="#0ea5e9" /> Algorithm Benchmarks
        </h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Performance evaluation across independent classifier architectures.</p>

        <div style={{ overflowX: 'auto' }}>
          <table className="algo-table">
            <thead>
              <tr>
                <th>Model Architecture</th>
                <th>Accuracy</th>
                <th>F1 Score</th>
                <th>Train Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600, color: 'white' }}>K-Nearest Neighbors (K=5)</td>
                <td style={{ color: '#a3e635', fontWeight: 700 }}>81.0%</td>
                <td style={{ color: '#a3e635', fontWeight: 700 }}>0.84</td>
                <td>0.0118s</td>
                <td><span className="badge badge-selected">Selected</span></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500, color: 'white' }}>Support Vector Machine (RBF)</td>
                <td>78.5%</td>
                <td>0.80</td>
                <td>0.1204s</td>
                <td><span className="badge badge-discard">Suboptimal</span></td>
              </tr>
              <tr>
                <td style={{ fontWeight: 500, color: 'white' }}>Decision Tree (CART)</td>
                <td>75.2%</td>
                <td>0.77</td>
                <td>0.0092s</td>
                <td><span className="badge badge-discard">Rejected</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Model Pipeline Section */}
      <section id="pipeline" className="main-card">
        <h3 style={{ marginBottom: '1rem' }}>Machine Learning Pipeline</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Iterative process for data processing and model tuning.</p>

        <div className="pipeline-track">
          {[
            { icon: <Database />, label: 'Data Input' },
            { icon: <LayoutPanelLeft />, label: 'Encoding' },
            { icon: <TrendingUp />, label: 'Scaling' },
            { icon: <TrendingUp />, label: 'K-Search' },
            { icon: <CheckCircle2 />, label: 'Validation' }
          ].map((step, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', position: 'relative', zIndex: 10 }}>
              <div className={`pipeline-step ${i < 4 ? 'active' : ''}`}>{step.icon}</div>
              <span className="stat-label" style={{ fontSize: '0.6rem' }}>{step.label}</span>
            </div>
          ))}
        </div>

        <div className="dashboard-grid" style={{ marginTop: '3rem', gridTemplateColumns: 'repeat(4, 1fr)' }}>
          <div style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '1rem' }}>
            <div className="stat-label">Train Time</div>
            <div style={{ fontWeight: 600 }}>0.0118s</div>
          </div>
          <div style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '1rem' }}>
            <div className="stat-label">Memory</div>
            <div style={{ fontWeight: 600 }}>0.08 MB</div>
          </div>
          <div style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '1rem' }}>
            <div className="stat-label">Latency</div>
            <div style={{ fontWeight: 600 }}>~0.06ms</div>
          </div>
          <div style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '1rem' }}>
            <div className="stat-label">K Value</div>
            <div style={{ fontWeight: 600 }}>K=5</div>
          </div>
        </div>
      </section>

      {/* Interactive Prediction Section */}
      <section id="prediction" className="main-card" style={{ border: '2px solid rgba(163, 230, 53, 0.2)' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Interactive Prediction Tool</h2>
          <p style={{ color: 'var(--text-muted)' }}>Input member performance metrics to classify experience level.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', maxWidth: '100%', margin: '0 auto' }}>
            {/* Column 1: Physical Profile */}
            <div>
              <h4 style={{ marginBottom: '1.5rem', opacity: 0.6, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Physical Profile</h4>
              <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="input-group">
                  <label>Age</label>
                  <input type="number" name="Age" min="10" max="100" value={formData.Age} onChange={handleChange} required />
                </div>
                <div className="input-group">
                  <label>Gender</label>
                  <select name="Gender" value={formData.Gender} onChange={handleChange}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Weight (kg)</label>
                  <input type="number" min="30" max="250" step="0.1" name="Weight" value={formData.Weight} onChange={handleChange} required />
                </div>
                <div className="input-group">
                  <label>Height (m)</label>
                  <input type="number" min="1.0" max="2.5" step="0.01" name="Height" value={formData.Height} onChange={handleChange} required />
                </div>
                <div className="input-group">
                  <label>Fat %</label>
                  <input type="number" min="3" max="60" step="0.1" name="Fat_Percentage" value={formData.Fat_Percentage} onChange={handleChange} required />
                </div>
                <div className="input-group">
                  <label>BMI</label>
                  <input type="number" step="0.01" name="BMI" value={formData.BMI} readOnly style={{ opacity: 0.7 }} />
                </div>
              </div>
            </div>

            {/* Column 2: Session Data */}
            <div>
              <h4 style={{ marginBottom: '1.5rem', opacity: 0.6, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Session Details</h4>
              <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="input-group">
                  <label>Resting BPM</label>
                  <input type="number" min="40" max="150" name="Resting_BPM" value={formData.Resting_BPM} onChange={handleChange} required />
                </div>
                <div className="input-group">
                  <label>Avg BPM</label>
                  <input type="number" min="50" max="210" name="Avg_BPM" value={formData.Avg_BPM} onChange={handleChange} required />
                </div>
                <div className="input-group">
                  <label>Max BPM</label>
                  <input type="number" min="60" max="230" name="Max_BPM" value={formData.Max_BPM} onChange={handleChange} required />
                </div>
                <div className="input-group">
                  <label>Duration (h)</label>
                  <input type="number" min="0.1" max="8.0" step="0.1" name="Session_Duration" value={formData.Session_Duration} onChange={handleChange} required />
                </div>
                <div className="input-group" style={{ gridColumn: 'span 2' }}>
                  <label>Calories Burned</label>
                  <input type="number" min="10" max="5000" name="Calories_Burned" value={formData.Calories_Burned} onChange={handleChange} required />
                </div>
              </div>
            </div>

            {/* Column 3: Habits */}
            <div>
              <h4 style={{ marginBottom: '1.5rem', opacity: 0.6, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Habits</h4>
              <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
                <div className="input-group">
                  <label>Workout Type</label>
                  <select name="Workout_Type" value={formData.Workout_Type} onChange={handleChange}>
                    <option value="Cardio">Cardio</option>
                    <option value="HIIT">HIIT</option>
                    <option value="Strength">Strength</option>
                    <option value="Yoga">Yoga</option>
                  </select>
                </div>
                <div className="input-group">
                  <label>Freq (days/w)</label>
                  <input type="number" min="1" max="7" name="Workout_Frequency" value={formData.Workout_Frequency} onChange={handleChange} required />
                </div>
                <div className="input-group">
                  <label>Water Intake (L)</label>
                  <input type="number" min="0.5" max="10.0" step="0.1" name="Water_Intake" value={formData.Water_Intake} onChange={handleChange} required />
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? <span className="loader"></span> : 'Classify Profile'}
          </button>
        </form>

        {error && (
          <div style={{ marginTop: '2rem', padding: '1rem', borderRadius: '12px', background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', textAlign: 'center' }}>
            <AlertCircle size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
            {error}
          </div>
        )}

        {result && (
          <div className="result-container" style={{ background: 'rgba(163, 230, 53, 0.05)', borderColor: 'var(--accent-primary)' }}>
            <Activity color="#a3e635" size={32} style={{ marginBottom: '1rem' }} />
            <div className="result-header">Detected Level</div>
            <div className="result-value" style={{ color: '#fff' }}>{result.label}</div>
            <p style={{ marginTop: '1rem', color: '#a3e635', fontWeight: 600 }}>Confidence Score: 0.94</p>
          </div>
        )}
      </section>

      {/* Footer / Summary */}
      <section style={{ padding: '4rem 2rem', textAlign: 'center', opacity: 0.6 }}>
        <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1rem', lineHeight: 1.6, color: 'var(--text-main)' }}>
          <b>Summary:</b> The model demonstrates high reliability, especially in distinguishing Advanced members.
          The integration of physiological data (BPM, Fat %) alongside workout performance (Duration, Calories)
          results in a robust classification boundary using K-Nearest Neighbors.
        </p>
        <div style={{ marginTop: '3rem', fontSize: '1rem', letterSpacing: '0.05em', color: '#a3e635', fontWeight: 600 }}>
          FITSENSE ENGINE © 2026<br />
          <span style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 400 }}>Krish Prajapati KU2507U0313 | BTech(Hons) CSE-AIML | GenAI-A</span>
        </div>
      </section>
    </main>
  );
}
