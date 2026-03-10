import { runTimer, restoreTimer } from './timer';
import {
  getLocalTimer,
  setInitialMode,
  setMode,
  setModeTimer,
} from './user/user-settings';
import { setInitialValues } from './user/user-stats';
import {
  modeListBtn,
  modeTimerInpList,
  runBtn,
  runIconElement,
  timerDisplay,
  timerRadial,
} from './utils/elements';
import {
  setBtnSettings,
  setBulletSessions,
  setVisualValues,
} from './utils/visual-settings';
import { setYear, today, todayFullDate } from './current-time-info';
import { setWeekStartReport } from './user/user-report';
import { setChartValues } from './utils/chart';

const resetBtn = document.querySelector<HTMLButtonElement>('#reset-timer');

const todaySessions = localStorage.getItem('daily-sessions');

const lastLogged = localStorage.getItem('last-logged');
const lastLoggedDay = lastLogged
  ? new Date(Number(lastLogged)).getDay()
  : todayFullDate.getDay();

const daysInterval = (today - Number(lastLogged)) / 86400000;
const daysIntervalGreaterThanAWeek = daysInterval >= 7;

if (timerDisplay && timerRadial) {
  if (runBtn && runIconElement && resetBtn) {
    runBtn.addEventListener('click', () => {
      runTimer();
      setBtnSettings();
      if (!runBtn?.hasAttribute('data-running')) {
        modeListBtn.forEach((item) => (item.disabled = false));
        modeTimerInpList.forEach((item) => (item.disabled = false));
      }
    });
    resetBtn.addEventListener('click', () => {
      restoreTimer();
      if (runBtn && runBtn.hasAttribute('data-running')) {
        setBtnSettings();
      }
      modeListBtn.forEach((item) => (item.disabled = false));
      modeTimerInpList.forEach((item) => (item.disabled = false));
    });
  }
}

modeListBtn.forEach((item) => {
  item.addEventListener('click', ({ target }) =>
    setMode(target as HTMLButtonElement),
  );
});

modeTimerInpList.forEach((item) => {
  item.addEventListener('change', ({ target }) =>
    setModeTimer(target as HTMLInputElement),
  );
});

if (
  (todayFullDate.getDay() < lastLoggedDay || daysIntervalGreaterThanAWeek) &&
  (!todaySessions || Number(todaySessions) === 0)
)
  setWeekStartReport();

setInitialValues();
setInitialMode();
setVisualValues(getLocalTimer());
setYear();
setBulletSessions();
setChartValues();