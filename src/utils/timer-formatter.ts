export const formatNumberToTimer = (
  timer: number,
): { hour: string; min: string; sec: string } => {
  const hour = Math.floor(timer / 3600).toString();
  const min = (Math.floor(timer / 60) % 60).toString().padStart(2, '0');
  const sec = Math.floor(timer % 60)
    .toString()
    .padStart(2, '0');

  return { hour, min, sec };
};
