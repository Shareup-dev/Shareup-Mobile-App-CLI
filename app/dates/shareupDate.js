import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(customParseFormat);
dayjs.extend(relativeTime);

export const fromShareupDate = (value, format) =>
  dayjs(value, format).fromNow();

export const formatCurrentDate = () =>
  dayjs().format('ddd, MMM D, YYYY h:mm A');
