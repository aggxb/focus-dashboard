export const todayFullDate = new Date();
todayFullDate.setHours(0, 0, 0, 0);
export const today = todayFullDate.getTime();

export const setYear = () => {
  const yearElement = document.querySelector<HTMLSpanElement>('#year');

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear().toString();
  }
};
