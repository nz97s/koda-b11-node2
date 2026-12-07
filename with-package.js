import moment from "moment"

function convertDate(date) {
    if (moment(date,"DD-MM-YY").isValid() == true ) {
        const newDate = moment(date,"DD-MM-YY").format("DD/MM/YYYY")
        console.log(newDate)
    } else {
        console.log("Error : Please Enter a valid date")
        return
    }
}
export default convertDate