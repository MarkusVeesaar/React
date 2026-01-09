
function Student(props){
    return(
        <div>
            <p>Name:{props.name}</p>
            <p>Age: {props.age}</p>
            <p>Student: {props.isSudent ? "yes" : "no"}</p>


        </div>
    )

} 

export default Student