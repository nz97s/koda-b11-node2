function convertDateM(date) {
 const match =
        typeof date === "string" && /^(\d{2})-(\d{2})-(\d{4})$/.exec(date)

    if (!match) {
        console.log("Please enter a valid date in DD-MM-YYYY format")
        return
    }

    const [, dayText, monthText, yearText] = match
    const day = Number(dayText)
    const month = Number(monthText)
    const year = Number(yearText)

    if (month < 1 || month > 12) {
        console.log("Please enter a valid date")
        return
    }

    const isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
    const daysInMonth = [
        31, isLeapYear ? 29 : 28, 31, 30, 31, 30,
        31, 31, 30, 31, 30, 31
    ]

    if (day < 1 || day > daysInMonth[month - 1]) {
        console.log("Please enter a valid date")
        return
    }

    console.log(`${dayText}/${monthText}/${yearText}`)
}
export default convertDateM