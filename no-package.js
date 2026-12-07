function convertDateM(date) {
    let dates = new Date(date).toLocaleString("id-ID").split(',')[0]
    if ( dates !== NaN) {
        console.log(dates)
    } else {
        console.log("Please enter a valid date!!")
    }
}
export default convertDateM