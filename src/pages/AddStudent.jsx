import { useState } from "react";
import { useDispatch } from "react-redux";
import { addStudent } from "../redux/slices/studentSlice";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const [student, setStudent] = useState({
    name: "",
    phone: "",
    email: "",
    age: "",
    class: "",
    grade: "",
    image: "",
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    dispatch(addStudent(student));

    navigate("/home");
  };

  return (
    <div className="container mt-4">

      <div className="card p-4 shadow">

        <h2>Add Student</h2>

        <form onSubmit={handleSubmit}>

          <input className="form-control mb-3" placeholder="Name" name="name" onChange={handleChange} />

          <input className="form-control mb-3" placeholder="Phone" name="phone" onChange={handleChange} />

          <input className="form-control mb-3" placeholder="Email" name="email" onChange={handleChange} />

          <input className="form-control mb-3" placeholder="Age" name="age" onChange={handleChange} />

          <input className="form-control mb-3" placeholder="Class" name="class" onChange={handleChange} />

          <input className="form-control mb-3" placeholder="Grade" name="grade" onChange={handleChange} />

          <input className="form-control mb-3" placeholder="Image URL" name="image" onChange={handleChange} />

          <button className="btn btn-success">
            Add Student
          </button>

        </form>

      </div>

    </div>
  );
};

export default AddStudent;