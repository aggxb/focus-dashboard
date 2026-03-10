import { today } from '../current-time-info';
import {
  userDailySessions,
  userTotalDays,
  userTotalSessions,
  userTotalTime,
} from '../utils/elements';
import { setVisualTotalTime } from '../utils/visual-settings';

const setInfo = (key: string, element?: HTMLSpanElement | null) => {
  const totalInfo = localStorage.getItem(key);
  let numTotalInfo = Number(totalInfo);

  if (!isNaN(numTotalInfo)) {
    numTotalInfo += 1;
    localStorage.setItem(key, `${numTotalInfo}`);
  }

  if (element) element.textContent = `${numTotalInfo}`;
};

export const setTotalSessions = () =>
  setInfo('total-sessions', userTotalSessions);

export const setDailySessions = () => {
  const dailySessions = localStorage.getItem('daily-sessions');
  let numDailySessions = Number(dailySessions);
  
  if (!isNaN(numDailySessions)) {
    if (numDailySessions === 0) setTotalDays();
  }

  setInfo('daily-sessions', userDailySessions);
};

export const setTotalTime = (time: number | string) => {
  localStorage.setItem('total-time', `${time}`);
  setVisualTotalTime();
};

export const setTotalDays = () => setInfo('total-days', userTotalDays);

export const setInitialValues = () => {
  const totalSessions = localStorage.getItem('total-sessions');
  const totalTime = localStorage.getItem('total-time');
  let dailySessions = localStorage.getItem('daily-sessions');
  const totalDays = localStorage.getItem('total-days');
  const lastLogged = localStorage.getItem('last-logged');

  const daysInterval = (today - Number(lastLogged)) / 86400000;

  if (!totalSessions) localStorage.setItem('total-sessions', '0');
  if (!totalTime) localStorage.setItem('total-time', '0');

  if (!dailySessions || Number(lastLogged) !== today) {
    localStorage.setItem('daily-sessions', '0');
    dailySessions = '0';
  }
  if (!totalDays || daysInterval > 1) localStorage.setItem('total-days', '0');

  if (userTotalSessions) userTotalSessions.textContent = totalSessions || '0';
  if (userTotalTime) setVisualTotalTime();
  if (userDailySessions) userDailySessions.textContent = dailySessions || '0';
  if (userTotalDays) userTotalDays.textContent = totalDays || '0';
};
