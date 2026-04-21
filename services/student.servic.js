const Student = require('../models/student.model');
const generateId = require('../utils/generateId');


let students = [];

exports.createStudent = async (data) => {
  const newStudent = new Student({
    id: generateId(),
    ...data,
    createdAt: new Date()
  });

  students.push(newStudent);
  return newStudent;
};

exports.getAllStudents = async ({ page = 1, limit = 5, search = '' }) => {
  let filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );
 const start = (page - 1) * limit;
  const end = start + Number(limit);

  return {
    total: filtered.length,
    data: filtered.slice(start, end)
  };
};

exports.getStudentById = async (id) => {
  return students.find(s => s.id === id);
};

exports.updateStudent = async (id, data) => {
  const index = students.findIndex(s => s.id === id);
  if (index === -1) return null;

  students[index] = { ...students[index], ...data };
  return students[index];
};
exports.deleteStudent = async (id) => {
  const index = students.findIndex(s => s.id === id);
  if (index === -1) return null;

  const deleted = students.splice(index, 1);
  return deleted[0];
};