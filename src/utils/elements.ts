export const timerDisplay =
  document.querySelector<HTMLParagraphElement>('#timer-display');
export const timerRadial =
  document.querySelector<HTMLDivElement>('#timer-radial');

export const runBtn = document.querySelector<HTMLButtonElement>('#run-timer');
export const runIconElement = runBtn?.querySelector('i');

export const bulletSessionsList = document.querySelectorAll<HTMLLIElement>(
  '#bullet-sessions li',
);
export const moreSessions =
  document.querySelector<HTMLSpanElement>('#more-sessions');

export const modeListBtn = Array.from(
  document.querySelectorAll<HTMLButtonElement>('.mode-list li button'),
);
export const modeTimerInpList = Array.from(
  document.querySelectorAll<HTMLInputElement>('.mode-timer-list li input'),
);

export const userTotalSessions =
  document.querySelector<HTMLSpanElement>('#total-sessions');
export const userDailySessions =
  document.querySelector<HTMLSpanElement>('#daily-sessions');
export const userTotalTime =
  document.querySelector<HTMLSpanElement>('#total-time');
export const userTotalDays =
  document.querySelector<HTMLSpanElement>('#total-days');

export const weekReportChart =
  document.querySelector<HTMLCanvasElement>('#week-report-chart');
