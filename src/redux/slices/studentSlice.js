import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchStudents = createAsyncThunk(
  "student/fetchStudents",
  async () => {
    const res = await api.get("/students");
    return res.data;
  }
);

export const addStudent = createAsyncThunk(
  "student/addStudent",
  async (student) => {
    const res = await api.post("/students", student);
    return res.data;
  }
);

export const updateStudent = createAsyncThunk(
  "student/updateStudent",
  async (student) => {
    const res = await api.put(`/students/${student.id}`, student);
    return res.data;
  }
);

export const deleteStudent = createAsyncThunk(
  "student/deleteStudent",
  async (id) => {
    await api.delete(`/students/${id}`);
    return id;
  }
);

const studentSlice = createSlice({
  name: "student",

  initialState: {
    students: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.students = action.payload;
      })

      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(addStudent.fulfilled, (state, action) => {
        state.students.push(action.payload);
      })

      .addCase(updateStudent.fulfilled, (state, action) => {
        state.students = state.students.map((item) =>
          item.id === action.payload.id ? action.payload : item
        );
      })

      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.students = state.students.filter(
          (item) => item.id !== action.payload
        );
      });
  },
});

export default studentSlice.reducer;