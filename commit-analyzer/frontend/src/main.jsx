// Use the globally available React and ReactDOM objects from the CDN
const { useState } = React;

// The App component is now in the same file
function App() {
  const [commitData, setCommitData] = useState({
    commitMessage: '',
    author: '',
    modifiedFiles: '',
    gitDiff: '',
  });
  const [analysisReport, setAnalysisReport] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCommitData(prevData => ({ ...prevData, [name]: value }));
  };

  const handleAnalyze = async () => {
    setIsLoading(true);
    setAnalysisReport(null);

    // Combine the structured data into a single string for the backend
    const commitDetails = `
Commit Message:
${commitData.commitMessage}

Author:
${commitData.author}

Modified Files:
${commitData.modifiedFiles}

Git Diff:
${commitData.gitDiff}
    `;

    try {
      const response = await fetch('http://localhost:3001/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ commitDetails }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      setAnalysisReport(data.report);
    } catch (error) {
      console.error('There was a problem with the fetch operation:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const inputStyle = { width: '100%', padding: '10px', boxSizing: 'border-box', marginBottom: '15px' };
  const labelStyle = { display: 'block', marginBottom: '5px', fontWeight: 'bold' };

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px', maxWidth: '900px', margin: 'auto' }}>
      <h1 style={{ textAlign: 'center' }}>Commit Intelligence Analyzer</h1>
      
      <div>
        <label htmlFor="commitMessage" style={labelStyle}>Commit Message</label>
        <textarea name="commitMessage" value={commitData.commitMessage} onChange={handleInputChange} style={inputStyle} rows={3} />

        <label htmlFor="author" style={labelStyle}>Author</label>
        <input type="text" name="author" value={commitData.author} onChange={handleInputChange} style={inputStyle} />

        <label htmlFor="modifiedFiles" style={labelStyle}>Modified Files</label>
        <textarea name="modifiedFiles" value={commitData.modifiedFiles} onChange={handleInputChange} style={inputStyle} rows={4} />

        <label htmlFor="gitDiff" style={labelStyle}>The Full Git Diff</label>
        <textarea name="gitDiff" value={commitData.gitDiff} onChange={handleInputChange} style={inputStyle} rows={15} />
      </div>
      <button onClick={handleAnalyze} disabled={isLoading} style={{ padding: '10px 20px' }}>
        {isLoading ? 'Analyzing...' : 'Analyze'}
      </button>

      {analysisReport && (
        <div 
          style={{ marginTop: '20px', border: '1px solid #ccc', padding: '20px', backgroundColor: '#f9f9f9' }}
          // Use dangerouslySetInnerHTML to render the HTML from Markdown
          // This is safe here because we trust the source of the HTML (our AI)
          dangerouslySetInnerHTML={{ __html: marked.parse(analysisReport) }}
        />
      )}
    </div>
  );
}

// Render the App component
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
