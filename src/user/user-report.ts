import { todayFullDate } from '../current-time-info';

export interface DayReport {
  key: number;
  day: string;
  sessions: string;
}

let dayStorage: DayReport[] = [
  {
    key: 0,
    day: 'Dom',
    sessions: '0',
  },
  {
    key: 1,
    day: 'Seg',
    sessions: '0',
  },
  {
    key: 2,
    day: 'Ter',
    sessions: '0',
  },
  {
    key: 3,
    day: 'Qua',
    sessions: '0',
  },
  {
    key: 4,
    day: 'Qui',
    sessions: '0',
  },
  {
    key: 5,
    day: 'Sex',
    sessions: '0',
  },
  {
    key: 6,
    day: 'Sáb',
    sessions: '0',
  },
];

let weekReport: DayReport[] | string | null =
  localStorage.getItem('week-report');

if (weekReport) {
  weekReport = JSON.parse(weekReport);
} else {
  weekReport = dayStorage;
}

export const setDailyReport = () => {
  if (weekReport && typeof weekReport !== 'string') {
    const actualDay = weekReport.find(
      ({ key }) => key === todayFullDate.getDay(),
    );
    const todaySessions = localStorage.getItem('daily-sessions');

    if (actualDay && todaySessions) {
      actualDay.sessions = todaySessions;
      localStorage.setItem('week-report', JSON.stringify(weekReport));
    }
  }
};

export const setWeekStartReport = () => {
  if (weekReport && typeof weekReport !== 'string') {
    weekReport.forEach((key) => (key.sessions = '0'));
    localStorage.setItem('week-report', JSON.stringify(weekReport));
  }
};
