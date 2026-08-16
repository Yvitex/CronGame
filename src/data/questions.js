// Quartz.NET cron format: Seconds Minutes Hours DayOfMonth Month DayOfWeek [Year]
export const QUESTIONS = [
  {
    expr: '0 0 12 * * ?',
    choices: [
      'Fires at 12:00 PM (noon) every day',
      'Fires at 12:00 AM (midnight) every day',
      'Fires every 12 minutes, all day every day',
      'Fires at 12:00 PM on the 1st of every month',
    ],
  },
  {
    expr: '0 15 10 ? * *',
    choices: [
      'Fires at 10:15 AM every day',
      'Fires at 3:10 PM every day',
      'Fires at 10:15 AM every Sunday only',
      'Fires every 15 minutes starting at 10:00 AM',
    ],
  },
  {
    expr: '0 15 10 ? * MON-FRI',
    choices: [
      'Fires at 10:15 AM every weekday (Monday through Friday)',
      'Fires at 10:15 AM every Saturday and Sunday',
      'Fires at 10:15 AM only on Monday and Friday',
      'Fires at 10:15 AM every day except Monday through Friday',
    ],
  },
  {
    expr: '0 15 10 15 * ?',
    choices: [
      'Fires at 10:15 AM on the 15th day of every month',
      'Fires at 10:15 AM every 15 days',
      'Fires 15 times at 10:00 AM every day',
      'Fires at 3:15 PM on the 10th of every month',
    ],
  },
  {
    expr: '0 15 10 L * ?',
    choices: [
      'Fires at 10:15 AM on the last day of every month',
      'Fires at 10:15 AM on the last Monday of every month',
      'Fires at 10:15 AM on the 1st day of every month',
      'Fires every minute from 10:00 to 10:15 AM on the last day of the month',
    ],
  },
  {
    expr: '0 15 10 LW * ?',
    choices: [
      'Fires at 10:15 AM on the last weekday (Mon–Fri) of every month',
      'Fires at 10:15 AM on the last Sunday of every month',
      'Fires at 10:15 AM every day during the last week of the month',
      'Fires at 10:15 AM on the 31st of every month',
    ],
  },
  {
    expr: '0 15 10 ? * 6L',
    choices: [
      'Fires at 10:15 AM on the last Friday of every month',
      'Fires at 10:15 AM on the 6th-to-last day of every month',
      'Fires at 10:15 AM on the last Saturday of every month',
      'Fires at 10:15 AM on the first Friday of every month',
    ],
  },
  {
    expr: '0 15 10 ? * 6#3',
    choices: [
      'Fires at 10:15 AM on the third Friday of every month',
      'Fires at 10:15 AM on the 6th day, 3 times a month',
      'Fires at 10:15 AM on the third Saturday of every month',
      'Fires at 10:15 AM on Friday of the 3rd week of the year',
    ],
  },
  {
    expr: '0 0 12 15W * ?',
    choices: [
      'Fires at 12:00 PM (noon) on the nearest weekday to the 15th of every month',
      'Fires at 12:00 PM on the 15th of every month, weekends included',
      'Fires at 12:00 PM every weekday until the 15th of the month',
      'Fires at 12:00 PM on the 15th week of the year',
    ],
  },
  {
    expr: '0 0/5 14 * * ?',
    choices: [
      'Fires every 5 minutes starting at 2:00 PM and ending at 2:55 PM, every day',
      'Fires once every 5 hours starting at 2:00 PM, every day',
      'Fires every 5 minutes from 2:00 PM to 5:00 PM, every day',
      'Fires at 2:05 PM and 2:00 PM only, every day',
    ],
  },
  {
    expr: '0 0/5 14,18 * * ?',
    choices: [
      'Fires every 5 minutes during the 2 PM hour and every 5 minutes during the 6 PM hour, every day',
      'Fires every 5 minutes between 2:00 PM and 6:00 PM, every day',
      'Fires at 2:18 PM every 5 minutes, every day',
      'Fires every 5 minutes during the 2 AM hour and the 6 PM hour, every day',
    ],
  },
  {
    expr: '0 10,44 14 ? 3 WED',
    choices: [
      'Fires at 2:10 PM and 2:44 PM every Wednesday in March',
      'Fires at 2:10 PM and 2:44 PM every Wednesday, 3 times a year',
      'Fires at 10:14 AM and 3:44 PM every Wednesday in March',
      'Fires at 2:10 PM and 2:44 PM on the 3rd Wednesday of every month',
    ],
  },
  {
    expr: '0 15 10 ? * MON,WED,FRI',
    choices: [
      'Fires at 10:15 AM every Monday, Wednesday, and Friday',
      'Fires at 10:15 AM every day except Monday, Wednesday, and Friday',
      'Fires at 10:15 AM only on the first Monday, Wednesday, and Friday of the month',
      'Fires at 10:15 AM every weekday, three times',
    ],
  },
  {
    expr: '0 0 0 1 1 ?',
    choices: [
      'Fires at midnight on January 1st every year',
      'Fires at midnight on the 1st of every month',
      'Fires at 1:00 AM on January 1st every year',
      'Fires once a year on January 1st at noon',
    ],
  },
  {
    expr: '0 11 11 11 11 ?',
    choices: [
      'Fires at 11:11 AM on November 11th every year',
      'Fires every 11 minutes on November 11th',
      'Fires at 11:00 AM on the 11th of every month',
      'Fires at 11:11 PM on November 11th every year',
    ],
  },
  {
    expr: '0 0 0 * * ?',
    choices: [
      'Fires at midnight every day',
      'Fires at noon every day',
      'Fires every hour on the hour, every day',
      'Fires once a month at midnight',
    ],
  },
  {
    expr: '0 0/30 8-9 5,20 * ?',
    choices: [
      'Fires every 30 minutes between 8:00 AM and 9:59 AM on the 5th and 20th of every month',
      'Fires every 30 minutes between 8:00 AM and 9:00 PM on the 5th and 20th of every month',
      'Fires at 8:05 AM and 9:20 AM every day',
      'Fires every 30 minutes from 8 AM to 9 AM, every 5th and 20th minute',
    ],
  },
  {
    expr: '0 0 12 ? * SUN',
    choices: [
      'Fires at 12:00 PM (noon) every Sunday',
      'Fires at 12:00 PM (noon) every Monday',
      'Fires at 12:00 AM (midnight) every Sunday',
      'Fires every Sunday at noon, only in the first week of the month',
    ],
  },
  {
    expr: '0 15 10 * * ? 2030',
    choices: [
      'Fires at 10:15 AM every day, but only during the year 2030',
      'Fires at 10:15 AM every day starting in 2030 onward',
      'Fires once at 10:15 AM on January 1st, 2030',
      'Fires at 10:15 AM every day for 2030 seconds',
    ],
  },
  {
    expr: '0 0 6 ? * MON#1',
    choices: [
      'Fires at 6:00 AM on the first Monday of every month',
      'Fires at 6:00 AM every Monday, once a year',
      'Fires at 6:00 AM on the 1st day of every month if it is a Monday',
      'Fires at 6:00 AM on the last Monday of every month',
    ],
  },
]
