
enum CourseStatus {
  Open = "Open",
  Closed = "Closed",
  Full = "Full"
}


interface Student {
  id: number;
  name: string;
}


interface Course {
  title: string;
  code: string;
  status: CourseStatus; 
  studentsList: Student[]; 
}


const enroll = (student: Student, course: Course): void => {

  if (course.status === CourseStatus.Open) {

    course.studentsList.push(student);
    console.log("✅ ลงทะเบียนสำเร็จ: คุณ %s ได้เข้าเรียนวิชา %s (%s) แล้ว", student.name, course.title, course.code);
  } else {

    console.log("❌ ไม่สามารถลงทะเบียนได้: วิชา %s (%s) มีสถานะเป็น %s", course.title, course.code, course.status);
  }
};

console.log("========== ระบบจำลองการลงทะเบียนเรียน ==========");

// สร้างรายชื่อนักเรียนสมมติ
let student1: Student = { id: 660101, name: "Panpan" };
let student2: Student = { id: 660102, name: "Somchai" };


let typescriptCourse: Course = {
  title: "Intro to TypeScript",
  code: "TS101",
  status: CourseStatus.Open,
  studentsList: []
};

let pythonCourse: Course = {
  title: "Advanced Python",
  code: "PY302",
  status: CourseStatus.Full, 
  studentsList: []
};


enroll(student1, typescriptCourse);

enroll(student2, pythonCourse);

console.log("-----------------------------------------------");
console.log("สรุปจำนวนคนในวิชา %s: %d คน", typescriptCourse.title, typescriptCourse.studentsList.length);
console.log("===============================================");