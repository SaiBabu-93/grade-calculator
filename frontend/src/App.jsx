import { useState } from 'react'
import GoalForm from './components/GoalForm'
import { calculateRequirement, getAllHistory } from './services/api'
import './App.css'
import HistoryTable from './components/HistoryTable';
import { useEffect } from 'react';

function App() {
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const [errorMessage, setErrorMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false);

  const handleCalculate = async (data) => {
    try {
      const response = await calculateRequirement(data);
      setResult(response);
      setErrorMessage("");
      refreshHistory();
    } catch (error) {
      setErrorMessage("Database connection failed. Is Spring Boot running?");
    }
  }

  const refreshHistory = async () => {
    setIsLoading(true);
    try {
      const data = await getAllHistory();
      const recentData = data.reverse().slice(0, 5);
      setHistory(recentData);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Database Error: Check if Spring Boot & MySQL are running.");
    }finally {
        setIsLoading(false); // Stop the spinner
    }
  }

  useEffect(() => {
    refreshHistory();
  }, []);



  return (
    <div className="app-container">
      <h1>🎓 Academic Goal Tracker</h1>
      <p>Find out exactly what you need in your remaining semesters.</p>
      <hr />
      <br />

      {errorMessage &&
        <div style={{ color: 'red', border: '1px solid red', padding: '10px', marginBottom: '20px' }}>
          ⚠️ {errorMessage}
        </div>
      }
      {isLoading && <p className="loading-text">Syncing with MySQL...</p>}

      <div className="dashboard-grid">


        
        <div className="form-card">
            <GoalForm onCalculate={handleCalculate} />
        </div>
          {result && (
            <div style={{ marginTop: '20px', padding: '20px', border: '1px solid #ddd', borderRadius: '10px' }}>
              <h3>Result:</h3>
              <p><strong>{result.message}</strong></p>
              {result.isPossible ? 
                <h2 style={{ color: 'green' }}>Required per Semester: {result.requiredPercentage}%</h2>:
                <h2 style={{ color: 'red' }}>Required Percentage Beyond range</h2>
              }
            </div>
          )}
        </div>


        <div className="history-card">
          <HistoryTable history={history}/>
        </div>



      </div>
  )


}

export default App
