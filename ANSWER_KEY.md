# Cron of the Damned — Answer Key

Quartz.NET cron expressions use **7 fields**, the last one optional:

```
Seconds  Minutes  Hours  DayOfMonth  Month  DayOfWeek  [Year]
0-59     0-59     0-23   1-31        1-12   1-7 or SUN-SAT   1970-2099
```

Special characters used below:

| Symbol | Meaning |
|---|---|
| `*` | every value in the field |
| `?` | "no specific value" — used in DayOfMonth or DayOfWeek when the other of the pair is specified |
| `,` | a list of values (e.g. `MON,WED,FRI`) |
| `-` | a range (e.g. `MON-FRI`, `8-9`) |
| `/` | step values (e.g. `0/5` = starting at 0, every 5) |
| `L` | last (last day of month, or last X-day of month when combined, e.g. `6L`) |
| `W` | nearest weekday to the given day |
| `#` | the nth occurrence of a weekday in the month (e.g. `6#3` = 3rd Friday) |

Note: in the DayOfWeek field, Quartz.NET numbers **1 = Sunday** through **7 = Saturday** (so Friday = `6`).

---

### 1. `0 0 12 * * ?`
**Answer:** Fires at 12:00 PM (noon) every day
**Why:** Seconds=`0`, Minutes=`0`, Hours=`12` pin the time to exactly noon. `DayOfMonth=*` and `Month=*` mean every day of every month, and `DayOfWeek=?` just says "don't care" since DayOfMonth already covers "every day."

### 2. `0 15 10 ? * *`
**Answer:** Fires at 10:15 AM every day
**Why:** Time is locked to 10:15:00 (`0 15 10`). `DayOfMonth=?` defers to DayOfWeek, and `DayOfWeek=*` means every day of the week — so effectively every single day.

### 3. `0 15 10 ? * MON-FRI`
**Answer:** Fires at 10:15 AM every weekday (Monday through Friday)
**Why:** Same 10:15:00 time. `DayOfWeek=MON-FRI` is a range covering Monday through Friday, and `DayOfMonth=?` yields to that field, so it skips Saturday and Sunday.

### 4. `0 15 10 15 * ?`
**Answer:** Fires at 10:15 AM on the 15th day of every month
**Why:** Time is 10:15:00. `DayOfMonth=15` pins it to the 15th, `Month=*` means every month, and `DayOfWeek=?` yields to DayOfMonth since a specific day-of-month is already set.

### 5. `0 15 10 L * ?`
**Answer:** Fires at 10:15 AM on the last day of every month
**Why:** `L` in the DayOfMonth field is shorthand for "the last day of the month," whatever that day happens to be (28th–31st).

### 6. `0 15 10 LW * ?`
**Answer:** Fires at 10:15 AM on the last weekday (Mon–Fri) of every month
**Why:** `LW` combines both modifiers: "last" + "weekday" — the last day of the month that isn't a Saturday or Sunday. If the month ends on a weekend, it steps back to the closest weekday.

### 7. `0 15 10 ? * 6L`
**Answer:** Fires at 10:15 AM on the last Friday of every month
**Why:** In the DayOfWeek field, `6` = Friday (recall 1=Sunday...7=Saturday). `6L` means "the last Friday of the month." `DayOfMonth=?` yields to this DayOfWeek expression.

### 8. `0 15 10 ? * 6#3`
**Answer:** Fires at 10:15 AM on the third Friday of every month
**Why:** `#3` means "the 3rd occurrence in the month" of the weekday given — `6` = Friday, so `6#3` = 3rd Friday.

### 9. `0 0 12 15W * ?`
**Answer:** Fires at 12:00 PM (noon) on the nearest weekday to the 15th of every month
**Why:** `15W` means "the weekday nearest to the 15th." If the 15th is a Saturday it fires the 14th (Friday); if it's a Sunday it fires the 16th (Monday); otherwise it fires on the 15th itself.

### 10. `0 0/5 14 * * ?`
**Answer:** Fires every 5 minutes starting at 2:00 PM and ending at 2:55 PM, every day
**Why:** `0/5` in the Minutes field means "start at minute 0, repeat every 5 minutes" — but the Hours field is locked to `14` (2 PM), so it only repeats within that single hour: :00, :05, :10 ... :55.

### 11. `0 0/5 14,18 * * ?`
**Answer:** Fires every 5 minutes during the 2 PM hour and every 5 minutes during the 6 PM hour, every day
**Why:** Same `0/5` minute-stepping as above, but Hours is now a list `14,18` — so the 5-minute repetition happens twice a day, once inside the 2 PM hour and once inside the 6 PM hour, not continuously in between.

### 12. `0 10,44 14 ? 3 WED`
**Answer:** Fires at 2:10 PM and 2:44 PM every Wednesday in March
**Why:** Minutes is a list `10,44` at Hour `14` (2 PM), giving two fire times a day. `Month=3` restricts it to March, and `DayOfWeek=WED` restricts it further to Wednesdays only.

### 13. `0 15 10 ? * MON,WED,FRI`
**Answer:** Fires at 10:15 AM every Monday, Wednesday, and Friday
**Why:** `MON,WED,FRI` is a list (not a range), so only those three named days match — Tuesday, Thursday, Saturday, and Sunday are excluded.

### 14. `0 0 0 1 1 ?`
**Answer:** Fires at midnight on January 1st every year
**Why:** Time is `0 0 0` = 00:00:00 (midnight). `DayOfMonth=1` and `Month=1` pin it to January 1st, and with no Year field it repeats every year.

### 15. `0 11 11 11 11 ?`
**Answer:** Fires at 11:11 AM on November 11th every year
**Why:** Minutes=`11`, Hours=`11` gives 11:11 AM. DayOfMonth=`11`, Month=`11` gives November 11th. All the elevens line up — a fittingly eerie/memorable expression.

### 16. `0 0 0 * * ?`
**Answer:** Fires at midnight every day
**Why:** `0 0 0` is 00:00:00, and `DayOfMonth=*`/`Month=*` with `DayOfWeek=?` means every single day, unrestricted.

### 17. `0 0/30 8-9 5,20 * ?`
**Answer:** Fires every 30 minutes between 8:00 AM and 9:59 AM on the 5th and 20th of every month
**Why:** `0/30` steps every 30 minutes (:00 and :30). `8-9` is an hour *range*, so it covers the entire 8 AM hour and entire 9 AM hour (last fire at 9:30). `DayOfMonth=5,20` restricts it to those two calendar days each month.

### 18. `0 0 12 ? * SUN`
**Answer:** Fires at 12:00 PM (noon) every Sunday
**Why:** Time is noon. `DayOfWeek=SUN` restricts it to Sundays only, and `DayOfMonth=?` yields to that.

### 19. `0 15 10 * * ? 2030`
**Answer:** Fires at 10:15 AM every day, but only during the year 2030
**Why:** Everything else matches "every day at 10:15 AM," but the optional 7th field pins execution to the year `2030` exclusively — it will never fire before or after that year.

### 20. `0 0 6 ? * MON#1`
**Answer:** Fires at 6:00 AM on the first Monday of every month
**Why:** `MON#1` uses the `#` (nth-occurrence) modifier on Monday, meaning the *first* Monday of each month specifically, not every Monday.

---

*Reference: [Quartz.NET Cron Trigger Tutorial](https://www.quartz-scheduler.net/documentation/quartz-3.x/tutorial/crontriggers.html)*
