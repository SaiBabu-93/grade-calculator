import React from 'react';
import './HistoryTable.css';

const HistoryTable = ({ history }) => {
    return (
        <div className="table-wrapper">
            <h3 style={{ marginBottom: '15px', color: '#334155' }}>Calculation History</h3>
            <table className="styled-table">
                <thead>
                    <tr>
                        <th>Target %</th>
                        <th>Required Next</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {history.map((item) => (
                        <tr key={item.id}>
                            <td>{item.targetPercentage}%</td>
                            <td style={{ fontWeight: '600' }}>
                                {item.requiredNext > 100 
                                    ? "Beyond Range" 
                                    : `${item.requiredNext.toFixed(2)}%`}
                            </td>
                            <td>
                                <span className={`status-badge ${item.isPossible ? 'status-possible' : 'status-impossible'}`}>
                                    {item.isPossible ? 'Possible' : 'Not Possible'}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default HistoryTable;