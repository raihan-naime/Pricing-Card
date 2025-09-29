import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const rechartData = [
  {
    "id": 1,
    "name": "Rahim",
    "physics": 85,
    "chemistry": 78,
    "math": 92
  },
  {
    "id": 2,
    "name": "Karim",
    "physics": 75,
    "chemistry": 82,
    "math": 88
  },
  {
    "id": 3,
    "name": "Ayesha",
    "physics": 90,
    "chemistry": 95,
    "math": 89
  },
  {
    "id": 4,
    "name": "Rafiq",
    "physics": 60,
    "chemistry": 70,
    "math": 65
  },
  {
    "id": 5,
    "name": "Nusrat",
    "physics": 88,
    "chemistry": 92,
    "math": 85
  }
]


const ResultsChart = () => {
    return (
        <div className=''>
            <LineChart width={500} height={500} data={rechartData}>
                <XAxis dataKey={'name'}></XAxis>
                <YAxis></YAxis>
            <Line dataKey='math'></Line>
            <Line dataKey={'chemistry'} stroke='#DD0303'></Line>
            </LineChart>
        </div>
    );
};

export default ResultsChart;