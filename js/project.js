const students = [
    {id: 1, studentName: "Ike John", score: 98, course :["English", "Maths", "Phy"]},
    {id: 2, studentName: "Okoro Peter", score: 79, course: ["English", "Maths", "Phys"]},
    {id: 3, studentName: "James prince", score: 88, course :["English", "Maths", "Phy"]},
    {id: 4, studentName: "Smith Grace", score: 78, course :["English", "Maths", "Phy"]},
];

//return the average of a student value pass to the argument "nameOfStudent"
function getAverage(nameOfStudent){
    const getStudents = students.find(student => student.studentName === nameOfStudent.trim())
    console.log(getStudents)
    if(getStudents){
        const averageScore = getStudents.score / getStudents.course.length;
        console.log(averageScore)
    }else{
        console.log("Student not found")
    }
}
getAverage(" Ike John ")

//return the average of all the student in the array list
function getAverageForAllStudents(student){
    const studentsAverage = students.map(student =>{
        return{
            name: student.studentName, 
            averageScore: student.score / student.course.length
        }
    })
    console.log(studentsAverage)
}
getAverageForAllStudents()


//return the student whose score value that is pass to the argument "scores" matches any score in the array 
function studentScores(scores){
    const studentScore50 = students.filter(student => {
        return student.score === scores
    })
        if(studentScore50.length > 0){
            console.log(studentScore50)
        }else{
            console.log(`No Student with score ${scores}`)
        }

}
studentScores(50)

//return all student name in upperCase
const upperCaseName = students.map(student => student.studentName.toUpperCase())
console.log(upperCaseName)


//return all student name using for..of methode
function report(){
    for(const student of students){
        console.log(student.studentName)
    }
}
report()