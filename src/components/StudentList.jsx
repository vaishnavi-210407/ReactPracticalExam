import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addStudent } from "../redux/slices/studentSlice";
import StudentCard from "./StudentCard";

const StudentList = () => {

  const dispatch = useDispatch();

  const { students } = useSelector((state) => state.student);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    dispatch(fetchStudents());
  }, []);

  let data = [...students];

  if (search) {
    data = data.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (filter) {
    data = data.filter((item) => item.class === filter);
  }

  if (sort === "name") {
    data.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sort === "age") {
    data.sort((a, b) => a.age - b.age);
  }

  return (
    <>

      <div className="row mb-4">

        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Search Student"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort</option>
            <option value="name">Name</option>
            <option value="age">Age</option>
          </select>
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">Filter Class</option>
            <option>BCA</option>
            <option>BBA</option>
            <option>BSC</option>
          </select>
        </div>

      </div>

      <div className="row">

        {data.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
          />
        ))}

      </div>

    </>
  );
};

export default StudentList;