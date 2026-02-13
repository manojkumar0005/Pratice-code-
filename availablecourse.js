
function showCourses(){

    fetch("http://localhost:8082/courses")
    .then((response) => response.json())
    .then((courses) =>{

        const datatable = document.getElementById("coursetable")

        courses.forEach(element => {
            var row = `<tr>
            <td>${element.courseId}</td>
            <td>${element.courseName}</td>
            <td>${element.trainer}</td>
            <td>${element.durationInWeek}</td>
            </tr>`

            datatable.innerHTML+=row;
        });

    });
}


function showEnrolledTable (){

     fetch("http://localhost:8082/courses/enrolled")
    .then((response) => response.json())
    .then((student) =>{

        const datatable = document.getElementById("enrolledtable")

        student.forEach(st => {
            var row1 = `<tr>
            <td>${st.name}</td>
            <td>${st.email}</td>
            <td>${st.courseName}</td>
            </tr>`

            datatable.innerHTML+=row1;
        });

    });

}



















