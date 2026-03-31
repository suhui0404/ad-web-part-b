const Person = require('./Person');

class Student extends Person {
  constructor(id, name) {
    super(name); 
    this.id = id;
  }
}

module.exports = Student;