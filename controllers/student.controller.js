const service = require('../services/student.service');

exports.create = async (req, res, next) => {
  try {
    const student = await service.createStudent(req.body);
    res.status(201).json(student);
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const result = await service.getAllStudents(req.query);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};
exports.getById = async (req, res, next) => {
  try {
    const student = await service.getStudentById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.status(200).json(student);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const updated = await service.updateStudent(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Student not found' });
    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};exports.remove = async (req, res, next) => {
  try {
    const deleted = await service.deleteStudent(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Student not found' });
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (err) {
    next(err);
  }
};