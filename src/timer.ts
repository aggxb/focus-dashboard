import { today } from './current-time-info';
import { setDailyReport } from './user/user-report';
import { getLocalTimer } from './user/user-settings';
import {
  setDailySessions,
  setTotalSessions,
  setTotalTime,
} from './user/user-stats';
import { setChartValues } from './utils/chart';
import { modeListBtn, modeTimerInpList, runBtn } from './utils/elements';
import { endTimerSound, startTimerSound } from './utils/sound-effects';
import {
  setBtnSettings,
  setBulletSessions,
  setVisualValues,
} from './utils/visual-settings';

let timer = getLocalTimer()
let totalTime = Number(localStorage.getItem('total-time'));
let initialTimer = timer;
let intervalId: number | null;

export const runTimer = () => {
  if (runBtn instanceof HTMLElement) {
    if (runBtn.hasAttribute('data-running')) {
      pauseTimer();
    } else {
      startTimer();
    }
  }
};

const startTimer = () => {
  startTimerSound.currentTime = 0;
  startTimerSound.play();
  const actualMode = localStorage.getItem('mode');

  if (!intervalId) {
    intervalId = setInterval(() => {
      timer -= 1;
      totalTime += 1;

      setVisualValues(timer, initialTimer);

      if (timer <= 0) {
        if (actualMode?.includes('focus')) {
          setTotalSessions();
          setDailySessions();
          setBulletSessions();
          setDailyReport();
          setChartValues();
          localStorage.setItem('last-logged', `${today}`);
        }
        setTimeout(() => {
          setBtnSettings();
          restoreTimer();
          endTimerSound.currentTime = 0;
          endTimerSound.play();
        }, 500);
      }
    }, 1000);
  }

  modeListBtn.forEach((item) => (item.disabled = true));
  modeTimerInpList.forEach((item) => (item.disabled = true));
};

const pauseTimer = () => {
  setTotalTime(totalTime);
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
  modeListBtn.forEach((item) => (item.disabled = false));
  modeTimerInpList.forEach((item) => (item.disabled = false));
};

export const restoreTimer = () => {
  timer = getLocalTimer();
  initialTimer = timer;

  pauseTimer();
  setVisualValues(timer, initialTimer);
};
