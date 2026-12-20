import moment from "moment"

function convertDate(date) {
    const parseDate = moment(date , "DD-MM-YY",true)
    if (parseDate.isValid()) {
        console.log(parseDate.format("DD/MM/YYYY"))
    } else {
        console.log("Error : Please Enter a valid date")
        return
    }
}
export default convertDate