import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { deleteStudent } from "../redux/slices/studentSlice";

const StudentCard = ({ student }) => {

    const dispatch = useDispatch();

    return (
        <div className="col-md-4 mb-4">

            <div className="card shadow">

                <img
                    src={student.image}
                    className="card-img-top"
                    height="250"
                />

                <div className="card-body">

                    <h4>{student.name}</h4>

                    <p><b>Phone :</b> {student.phone}</p>

                    <p><b>Email :</b> {student.email}</p>

                    <p><b>Age :</b> {student.age}</p>

                    <p><b>Class :</b> {student.class}</p>

                    <p><b>Grade :</b> {student.grade}</p>

                    <Link
                        to={`/edit/${student.id}`}
                        className="btn btn-warning me-2"
                    >
                        Edit
                    </Link>

                    <button
                        className="btn btn-danger"
                        onClick={() => dispatch(deleteStudent(student.id))}
                    >
                        Delete
                    </button>

                </div>

            </div>

        </div>
    );
};

export default StudentCard;