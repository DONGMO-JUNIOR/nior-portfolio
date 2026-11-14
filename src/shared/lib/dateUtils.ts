import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import utc from 'dayjs/plugin/utc'

import { DateFormat } from './enum'

dayjs.extend(utc)
dayjs.extend(relativeTime)

export const convertLocalDateToUtcISOString = (localDate: Date): string =>
  dayjs(localDate).utc().format()

export const convertUtcISOStringToLocalFormatted = (
  utcISOString: string,
  format = DateFormat.YEAR_MONTH_DATE_TIME,
): string => dayjs(utcISOString).format(format)

export const convertUtcISOStringToLocalRelative = (utcISOString: string): string =>
  dayjs(utcISOString).fromNow()
