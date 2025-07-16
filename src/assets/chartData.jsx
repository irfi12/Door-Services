// src/assets/chartData.js

export const dataline = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
  datasets: [
    {
      label: 'Hours Worked',
      data: [40, 50, 35, 60, 45],
      borderColor: 'rgba(75,192,192,1)',
      backgroundColor: 'rgba(75,192,192,0.2)',
      tension: 0.3, // smooth curves
    },
  ],
};

export const databar = {
  labels: ['Plumber', 'Electrician', 'Handyman','Professional', 'Education'],
  datasets: [ 
    {
      label: 'work data',
      data: [120, 190, 56 , 33,99],
      backgroundColor: ['#f87171', '#60a5fa', '#34d399', '#60a5fa' , '#f87171'],
    },
  ],
};
