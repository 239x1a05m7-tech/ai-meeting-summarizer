import { useState } from "react";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [file, setFile] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
      setShowSummary(false);
    }
  };

  const generateSummary = () => {
    if (!file) {
      alert("Please upload a meeting file first.");
      return;
    }

    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      setShowSummary(true);
      setActivePage("summary");
    }, 2000);
  };

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="logo">
          <div className="logo-icon">AI</div>
          <div>
            <h2>Meeting AI</h2>
            <span>Summarizer</span>
          </div>
        </div>

        <nav>

          <button
            className={activePage === "dashboard" ? "nav-item active" : "nav-item"}
            onClick={() => setActivePage("dashboard")}
          >
            <span>🏠</span>
            Dashboard
          </button>

          <button
            className={activePage === "upload" ? "nav-item active" : "nav-item"}
            onClick={() => setActivePage("upload")}
          >
            <span>🎙️</span>
            Upload Meeting
          </button>

          <button
            className={activePage === "summary" ? "nav-item active" : "nav-item"}
            onClick={() => setActivePage("summary")}
          >
            <span>📋</span>
            Summary
          </button>

          <button
            className={activePage === "history" ? "nav-item active" : "nav-item"}
            onClick={() => setActivePage("history")}
          >
            <span>📚</span>
            Meeting History
          </button>

          <button
            className={activePage === "settings" ? "nav-item active" : "nav-item"}
            onClick={() => setActivePage("settings")}
          >
            <span>⚙️</span>
            Settings
          </button>

        </nav>

        <div className="sidebar-bottom">
          <div className="help-box">
            <div className="help-icon">?</div>
            <div>
              <strong>Need Help?</strong>
              <p>Learn how to use Meeting AI</p>
            </div>
          </div>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main">

        {/* Header */}
        <header className="header">

          <div>
            <h1>
              {activePage === "dashboard" && "Dashboard"}
              {activePage === "upload" && "Upload Meeting"}
              {activePage === "summary" && "Meeting Summary"}
              {activePage === "history" && "Meeting History"}
              {activePage === "settings" && "Settings"}
            </h1>

            <p>
              {activePage === "dashboard" &&
                "Manage and summarize your meetings easily."}

              {activePage === "upload" &&
                "Upload your meeting recording to generate a summary."}

              {activePage === "summary" &&
                "View important information from your meeting."}

              {activePage === "history" &&
                "View your previous meeting summaries."}

              {activePage === "settings" &&
                "Manage your application preferences."}
            </p>
          </div>

          <div className="header-right">

            <button className="notification">
              🔔
              <span></span>
            </button>

            <div className="profile">
              <div className="avatar">S</div>

              <div>
                <strong>Swetha</strong>
                <small>Student</small>
              </div>

              <span>⌄</span>
            </div>

          </div>

        </header>

        {/* Dashboard */}
        {activePage === "dashboard" && (
          <section className="content">

            <div className="welcome">
              <div>
                <h2>Good Morning! 👋</h2>
                <p>
                  Upload your meeting recording and let AI create
                  a concise summary for you.
                </p>
              </div>

              <button
                className="primary-button"
                onClick={() => setActivePage("upload")}
              >
                + New Meeting
              </button>
            </div>

            {/* Statistics */}
            <div className="stats">

              <div className="stat-card">
                <div className="stat-icon blue">🎙️</div>
                <div>
                  <span>Total Meetings</span>
                  <h2>24</h2>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon purple">✨</div>
                <div>
                  <span>Summarized</span>
                  <h2>20</h2>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon green">✅</div>
                <div>
                  <span>Action Items</span>
                  <h2>47</h2>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon orange">⏱️</div>
                <div>
                  <span>Time Saved</span>
                  <h2>12h</h2>
                </div>
              </div>

            </div>

            {/* Upload Box */}
            <div className="upload-card">

              <div className="upload-icon">
                🎙️
              </div>

              <h2>Summarize a New Meeting</h2>

              <p>
                Upload your meeting recording and get an AI-powered
                summary in seconds.
              </p>

              <button
                className="upload-button"
                onClick={() => setActivePage("upload")}
              >
                Upload Meeting
              </button>

              <small>
                Supported formats: MP3, WAV, M4A, MP4
              </small>

            </div>

            {/* Recent Meetings */}
            <div className="section-title">

              <div>
                <h2>Recent Meetings</h2>
                <p>Your latest meeting summaries</p>
              </div>

              <button
                className="view-button"
                onClick={() => setActivePage("history")}
              >
                View All →
              </button>

            </div>

            <MeetingList />

          </section>
        )}

        {/* Upload Page */}
        {activePage === "upload" && (
          <section className="content">

            <div className="upload-page">

              <div className="large-upload-icon">
                🎙️
              </div>

              <h2>Upload Your Meeting</h2>

              <p>
                Select an audio or video recording of your meeting.
              </p>

              <label className="drop-zone">

                <input
                  type="file"
                  accept=".mp3,.wav,.m4a,.mp4"
                  onChange={handleFileChange}
                />

                <div className="cloud-icon">☁️</div>

                <h3>
                  {file
                    ? file.name
                    : "Drag & drop your meeting file here"}
                </h3>

                <p>
                  or click to browse from your computer
                </p>

                <span>
                  MP3 • WAV • M4A • MP4
                </span>

              </label>

              {file && (
                <div className="selected-file">

                  <div className="file-icon">🎵</div>

                  <div>
                    <strong>{file.name}</strong>
                    <p>
                      {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>

                  <button
                    onClick={() => setFile(null)}
                  >
                    ✕
                  </button>

                </div>
              )}

              {processing && (
                <div className="processing">

                  <div className="spinner"></div>

                  <h3>Analyzing your meeting...</h3>

                  <p>
                    Converting speech to text and generating summary.
                  </p>

                </div>
              )}

              <button
                className="generate-button"
                onClick={generateSummary}
                disabled={processing}
              >
                {processing
                  ? "Processing..."
                  : "✨ Generate Summary"}
              </button>

            </div>

          </section>
        )}

        {/* Summary Page */}
        {activePage === "summary" && (
          <section className="content">

            <div className="summary-top">

              <div>
                <span className="badge">AI GENERATED</span>

                <h2>Project Discussion Meeting</h2>

                <p>September 26, 2026 • 45 minutes</p>
              </div>

              <button className="download-button">
                📥 Download PDF
              </button>

            </div>

            <div className="summary-grid">

              {/* Main Summary */}
              <div className="summary-main">

                <div className="card">

                  <div className="card-title">
                    <span>📋</span>
                    <h3>Meeting Summary</h3>
                  </div>

                  <p className="summary-text">
                    The team discussed the development progress of
                    the AI Meeting Summarizer project. The frontend
                    design was reviewed and the team discussed the
                    database and upcoming testing activities.
                  </p>

                </div>

                <div className="card">

                  <div className="card-title">
                    <span>💡</span>
                    <h3>Key Discussion Points</h3>
                  </div>

                  <ul className="points">
                    <li>
                      Frontend development and dashboard design
                      were discussed.
                    </li>

                    <li>
                      The database structure was reviewed.
                    </li>

                    <li>
                      Testing activities will begin next week.
                    </li>

                    <li>
                      The team discussed project documentation.
                    </li>
                  </ul>

                </div>

                <div className="card">

                  <div className="card-title">
                    <span>🗣️</span>
                    <h3>Transcript</h3>
                  </div>

                  <div className="transcript">

                    <div className="speaker">
                      <div className="speaker-avatar">S1</div>

                      <div>
                        <strong>Speaker 1</strong>
                        <p>
                          Today we will discuss the progress
                          of our AI Meeting Summarizer project.
                        </p>
                      </div>
                    </div>

                    <div className="speaker">
                      <div className="speaker-avatar">S2</div>

                      <div>
                        <strong>Speaker 2</strong>
                        <p>
                          The frontend design has been completed
                          and we can start integrating the backend.
                        </p>
                      </div>
                    </div>

                    <div className="speaker">
                      <div className="speaker-avatar">S1</div>

                      <div>
                        <strong>Speaker 1</strong>
                        <p>
                          We should complete database integration
                          before starting final testing.
                        </p>
                      </div>
                    </div>

                  </div>

                </div>

              </div>

              {/* Side Cards */}
              <div className="summary-side">

                <div className="card">

                  <div className="card-title">
                    <span>✅</span>
                    <h3>Decisions</h3>
                  </div>

                  <div className="decision">
                    <span>✓</span>
                    <p>
                      React will be used for the frontend.
                    </p>
                  </div>

                  <div className="decision">
                    <span>✓</span>
                    <p>
                      MongoDB will be used for storing meetings.
                    </p>
                  </div>

                </div>

                <div className="card">

                  <div className="card-title">
                    <span>📌</span>
                    <h3>Action Items</h3>
                  </div>

                  <div className="action-item">

                    <div className="action-check">
                      ○
                    </div>

                    <div>
                      <strong>Complete frontend</strong>
                      <p>Ravi</p>
                    </div>

                    <span className="deadline">
                      Friday
                    </span>

                  </div>

                  <div className="action-item">

                    <div className="action-check">
                      ○
                    </div>

                    <div>
                      <strong>Complete database</strong>
                      <p>Priya</p>
                    </div>

                    <span className="deadline">
                      Thursday
                    </span>

                  </div>

                  <div className="action-item">

                    <div className="action-check">
                      ○
                    </div>

                    <div>
                      <strong>Prepare testing</strong>
                      <p>Team</p>
                    </div>

                    <span className="deadline">
                      Monday
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </section>
        )}

        {/* History */}
        {activePage === "history" && (
          <section className="content">

            <div className="history-header">

              <div>
                <h2>Meeting History</h2>
                <p>Access your previous meeting summaries.</p>
              </div>

              <input
                className="search"
                placeholder="🔍 Search meetings..."
              />

            </div>

            <MeetingList />

          </section>
        )}

        {/* Settings */}
        {activePage === "settings" && (
          <section className="content">

            <div className="card settings-card">

              <h2>Settings</h2>

              <div className="setting-row">
                <div>
                  <strong>Profile Name</strong>
                  <p>Change your display name.</p>
                </div>

                <input value="Swetha" readOnly />
              </div>

              <div className="setting-row">
                <div>
                  <strong>Notifications</strong>
                  <p>Receive meeting notifications.</p>
                </div>

                <input type="checkbox" defaultChecked />
              </div>

              <div className="setting-row">
                <div>
                  <strong>Auto Save</strong>
                  <p>Automatically save meeting summaries.</p>
                </div>

                <input type="checkbox" defaultChecked />
              </div>

            </div>

          </section>
        )}

      </main>

    </div>
  );
}


/* Meeting List Component */

function MeetingList() {

  const meetings = [
    {
      title: "Project Discussion",
      date: "September 26, 2026",
      duration: "45 minutes",
      icon: "📊"
    },
    {
      title: "Team Meeting",
      date: "September 24, 2026",
      duration: "32 minutes",
      icon: "👥"
    },
    {
      title: "Client Discussion",
      date: "September 22, 2026",
      duration: "28 minutes",
      icon: "💼"
    },
    {
      title: "Weekly Review",
      date: "September 20, 2026",
      duration: "40 minutes",
      icon: "📅"
    }
  ];

  return (
    <div className="meeting-list">

      {meetings.map((meeting, index) => (

        <div className="meeting-card" key={index}>

          <div className="meeting-icon">
            {meeting.icon}
          </div>

          <div className="meeting-info">
            <h3>{meeting.title}</h3>
            <p>
              {meeting.date} • {meeting.duration}
            </p>
          </div>

          <span className="status">
            Summarized
          </span>

          <button className="view-summary">
            View →
          </button>

        </div>

      ))}

    </div>
  );
}

export default App;