import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { useDispatch } from "react-redux";
import { updateStudent } from "../redux/slices/studentSlice";

const EditStudent = () => {

  const { id } = useParams();

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    phone: "",
    email: "",
    age: "",
    class: "",
    grade: "",
    image: "",
  });

  useEffect(() => {

    api.get(`/students/${id}`)

      .then((res) => setStudent(res.data));

  }, []);

  const handleChange = (e) => {

    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    dispatch(updateStudent(student));

    navigate("/home");
  };

  return (
    <div className="container mt-4">

      <div className="card p-4 shadow">

        <h2>Edit Student</h2>

        <form onSubmit={handleSubmit}>

          <input className="form-control mb-3" name="name" value={student.name} onChange={handleChange} />

          <input className="form-control mb-3" name="phone" value={student.phone} onChange={handleChange} />

          <input className="form-control mb-3" name="email" value={student.email} onChange={handleChange} />

          <input className="form-control mb-3" name="age" value={student.age} onChange={handleChange} />

          <input className="form-control mb-3" name="class" value={student.class} onChange={handleChange} />

          <input className="form-control mb-3" name="grade" value={student.grade} onChange={handleChange} />

          <input className="form-control mb-3" name="image" value={student.image} onChange={handleChange} />

          <button className="btn btn-primary">
            Update Student
          </button>

        </form>

      </div>

    </div>
  );
};

export default EditStudent;