import React, { useState } from 'react';
import logo from '../assets/sgt2.jpg';
import './GoalForm.css';

const GoalForm = ({ onCalculate }) => {
    const emptyForm = {
        currentPercentage: '',
        smestersDone: '',
        totalSemesters: 8,
        targetPercentage: '' // Matches your handle function below
    };
    const [formData, setFormData] = useState(emptyForm);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.currentPercentage > 100 || formData.targetPercentage > 100) {
            alert("Percentage cannot be more than 100!");
            return;
        }

        // LOGIC CHECK: Completed semesters can't be more than total
        if (parseInt(formData.smestersDone) >= parseInt(formData.totalSemesters)) {
            alert("Completed semesters must be less than total semesters!");
            return;
        }
        const dataToSend = {
            currentPercentage: parseFloat(formData.currentPercentage),
            smestersDone: parseInt(formData.smestersDone),
            totalSemesters: parseInt(formData.totalSemesters),
            targetPercentage: parseFloat(formData.targetPercentage)
        };
        console.log("Sending clean data:", dataToSend);
        onCalculate(dataToSend);
        setFormData(emptyForm);
    };

    return (
        /* Using the class 'first-section' for the side-by-side Flexbox */
        <div className="first-section">

            <form onSubmit={handleSubmit} className='form-section'>
                <input
                    type="number"
                    className="custom-input"
                    placeholder="Current Aggregate %"
                    value={formData.currentPercentage}
                    required
                    onChange={(e) => setFormData({ ...formData, currentPercentage: e.target.value })}
                />

                <input
                    type='number'
                    className="custom-input"
                    placeholder='Total Semesters'
                    value={formData.totalSemesters}
                    required
                    onChange={(e) => setFormData({ ...formData, totalSemesters: e.target.value })}
                />

                <input
                    type="number"
                    className="custom-input"
                    placeholder='Semesters Completed'
                    value={formData.smestersDone}
                    required
                    onChange={(e) => setFormData({ ...formData, smestersDone: e.target.value })}
                />

                <input
                    type="number"
                    className="custom-input"
                    placeholder='Target Final %'
                    value={formData.targetPercentage}
                    required
                    onChange={(e) => setFormData({ ...formData, targetPercentage: e.target.value })}
                />

                <button
                    type='submit'
                    className="calculate-btn"
                    disabled={isLoading}
                >
                    {isLoading ? "Calculating..." : "Calculate My Target"}
                </button>
            </form>

            <div className="image-section">
                <img src={logo} alt="profile" className="form-illustration" />
            </div>
        </div>
    );
};

export default GoalForm;