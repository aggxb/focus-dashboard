import { restoreTimer } from '../timer';
import { modeListBtn, modeTimerInpList } from '../utils/elements';
import { setVisualValues } from '../utils/visual-settings';

export const setMode = (target: HTMLButtonElement) => {
  modeListBtn.forEach((item) => item.removeAttribute('data-active'));
  target.setAttribute('data-active', '');
  localStorage.setItem('mode', target.id.replace('-btn', ''));

  restoreTimer();
};

export const setInitialMode = () => {
  const localMode = localStorage.getItem('mode');

  if (localMode) {
    const modeBtn = modeListBtn.find((item) => item.id.includes(localMode));
    modeBtn?.setAttribute('data-active', '');
  } else {
    localStorage.setItem('mode', 'focus-mode');
    const focusModeBtn = modeListBtn.find((item) =>
      item.id.includes('focus-mode'),
    );
    focusModeBtn?.setAttribute('data-active', '');
  }
};

export const setModeTimer = (target: HTMLInputElement) => {
  if (target.value === '' || target.value === '0') target.value = '1';
  if (target.valueAsNumber > 720) target.value = '720';

  const mode = target.id.replace('-inp', '');

  const actualMode = localStorage.getItem('mode');

  const normalizedValue = target.value.replaceAll(/[-.]/g, '');
  target.value = normalizedValue;

  localStorage.setItem(`${mode}-timer`, normalizedValue);

  const valueInMin = Number(normalizedValue) * 60;

  restoreTimer();

  if (
    !isNaN(target.valueAsNumber) &&
    actualMode &&
    target.id.includes(actualMode)
  ) {
    setVisualValues(valueInMin);
  }
};

export const getLocalTimer = () => {
  let actualModeTimer;
  const actualMode = localStorage.getItem('mode');

  modeTimerInpList.forEach((item) => {
    const modeTimer = localStorage.getItem(item.id.replace('inp', 'timer'));

    if (modeTimer) {
      item.value = modeTimer;
    } else {
      if (item.id.includes('focus')) {
        localStorage.setItem(`${item.id.replace('inp', 'timer')}`, '25');
        item.value = '25';
      }
      if (item.id.includes('short')) {
        localStorage.setItem(`${item.id.replace('inp', 'timer')}`, '5');
        item.value = '5';
      }
      if (item.id.includes('long')) {
        localStorage.setItem(`${item.id.replace('inp', 'timer')}`, '10');
        item.value = '10';
      }
    }
  });

  if (actualMode) {
    actualModeTimer = localStorage.getItem(`${actualMode}-timer`);
    return Number(actualModeTimer) * 60;
  } else {
    return 25 * 60;
  }
};
