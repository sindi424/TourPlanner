import React, { useState } from "react";
import axios from "axios";

const LogForm = ({ tourId, onLogCreated }) => {
    const [timestamp, setTimestamp] = useState('');
    const [comment, setComment] = useState('');
    const [difficulty, setDifficulty] = useState(1);
    const [totalDistance, setTotalDistance] = useState('');
    const [hours, setHours] = useState('');
    const [minutes, setMinutes] = useState('');
    const [rating, setRating] = useState(1);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const h = parseInt(hours || '0', 10);
        const m = parseInt(minutes || '0', 10);
        if (h * 60 + m <= 0) {
            alert('Please enter a total time greater than 0.');
            return;
        }

        const newLog = {
            timestamp,
            comment,
            difficulty,
            totalDistance,
            totalTime: `PT${h}H${m}M`, // ISO-8601 duration, which the backend expects
            rating,
            tourId,
        };

        try {
            const response = await axios.post('/tour-logs', newLog, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (response.status === 200) {
                if (onLogCreated) {
                    onLogCreated(response.data); // go back to the list, which reloads the logs
                } else {
                    alert('Log created successfully');
                }
            } else {
                alert('Failed to create log');
            }
        } catch (error) {
            console.error('Error creating log', error);
            alert('Could not create the log: ' + (error.response?.data?.error || error.message));
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Timestamp:</label>
                <input
                    type="datetime-local"
                    value={timestamp}
                    onChange={(e) => setTimestamp(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Comment:</label>
                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Difficulty (1-10):</label>
                <input
                    type="number"
                    min="1"
                    max="10"
                    value={difficulty}
                    onChange={(e) => setDifficulty(parseInt(e.target.value))}
                    required
                />
            </div>
            <div>
                <label>Total Distance (in m):</label>
                <input
                    type="number"
                    step="0.01"
                    value={totalDistance}
                    onChange={(e) => setTotalDistance(parseFloat(e.target.value))}
                    required
                />
            </div>
            <div>
                <label>Total Time:</label>
                <input
                    type="number"
                    min="0"
                    placeholder="hours"
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    style={{ width: '80px' }}
                /> h{' '}
                <input
                    type="number"
                    min="0"
                    max="59"
                    placeholder="minutes"
                    value={minutes}
                    onChange={(e) => setMinutes(e.target.value)}
                    style={{ width: '80px' }}
                /> min
            </div>
            <div>
                <label>Rating (1-10):</label>
                <input
                    type="number"
                    min="1"
                    max="10"
                    value={rating}
                    onChange={(e) => setRating(parseInt(e.target.value))}
                    required
                />
            </div>
            <button type="submit">Create Log</button>
        </form>
    );
};

export default LogForm;
