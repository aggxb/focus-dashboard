import {
  bulletSessionsList,
  moreSessions,
  runBtn,
  runIconElement,
  timerDisplay,
  timerRadial,
  userTotalTime,
} from './elements';
import { formatNumberToTimer } from './timer-formatter';

export const setVisualValues = (
  timer: number = 0,
  initialTimer: number = timer,
) => {
  const { min, sec } = formatNumberToTimer(timer);
  if (timerDisplay) timerDisplay.textContent = `${min}:${sec}`;

  if (timerRadial instanceof HTMLDivElement) {
    timerRadial.style.setProperty('--value', `${(timer / initialTimer) * 100}`);
  }
};

export const setVisualTotalTime = () => {
  const totalTime = localStorage.getItem('total-time');
  let numTotalTime = Number(totalTime);

  if (!isNaN(numTotalTime)) {
    let { hour, min } = formatNumberToTimer(numTotalTime);

    if (userTotalTime) {
      userTotalTime.textContent = `${hour != '0' ? `${hour}h` : ''}${min}min`;
    }
  }
};

export const setBtnSettings = (isChangingMode?: boolean) => {
  if (runBtn && runIconElement) {
    if (runBtn.hasAttribute('data-running') || isChangingMode) {
      runBtn.removeAttribute('data-running');
      runIconElement.classList.replace('ph-pause', 'ph-play');
    } else {
      runBtn.setAttribute('data-running', '');
      runIconElement.classList.replace('ph-play', 'ph-pause');
    }
  }
};

export const setBulletSessions = () => {
  const dailySessions = localStorage.getItem('daily-sessions');
  const numDailySessions = Number(dailySessions);

  if (!isNaN(numDailySessions)) {
    for (let i = 0; i < numDailySessions && i < 5; i++) {
      bulletSessionsList[i].classList.value = 'size-4 rounded-full border neon';
    }

    if (numDailySessions > 5 && moreSessions) {
      moreSessions.textContent = `+${numDailySessions - 5}`;
    }
  }
};
