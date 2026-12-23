function Student (){
    const name ="Satish";
    const course ="React Development";
    const status ="Learning";

    return (
        <div>
            <h2>Student Details</h2>
            <p>Name: {name}</p>
            <p>Course: {course}</p>
            <p>Status: {status}</p>
        </div>
    );
}
export default Student;