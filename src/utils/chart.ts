import Chart from 'chart.js/auto';
import { weekReportChart } from './elements';
import type { DayReport } from '../user/user-report';

Chart.defaults.backgroundColor = '#fda5d5';
Chart.defaults.borderColor = 'transparent';
Chart.defaults.color = '#fff';

export const setChartValues = () => {
  let weekReport: DayReport[] | string | null =
    localStorage.getItem('week-report');
  if (weekReport) weekReport = JSON.parse(weekReport);

  if (weekReportChart && weekReport && typeof weekReport !== 'string') {
    const chartStatus = Chart.getChart(weekReportChart);
    if (chartStatus !== undefined) chartStatus.destroy();

    new Chart(weekReportChart, {
      type: 'bar',
      data: {
        labels: weekReport.map((key) => key.day),
        datasets: [
          {
            label: 'Sessões',
            data: weekReport.map((key) => key.sessions),
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        scales: {
          y: {
            min: 0,
            max: 10,
          },
        },
        plugins: {
          tooltip: {
            enabled: true,
          },
          legend: {
            labels: {
              font: {
                size: 16,
                family: "'SF Pro Display', 'BlinkMacSystemFont', 'sans-serif'",
              },
            },
            title: {
              font: {
                size: 24,
              },
            },
          },
        },
      },
    });
  }
};
