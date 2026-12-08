export const COURSES = [
  "B.Tech Computer Science",
  "B.Tech Electronics",
  "B.Tech Mechanical",
  "BCA",
  "MCA",
  "B.Sc Mathematics",
  "MBA",
];

export const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

export const emptyForm = {
  name: "",
  email: "",
  phone: "",
  dob: "",
  course: "",
  year: "",
  address: "",
};

// Returns an object of { field: message }. Empty object means the form is valid.
export function validate(values, students, editingId) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim().toLowerCase();

  if (!name) errors.name = "Enter the student's full name.";
  else if (name.length < 3) errors.name = "Name must be at least 3 characters.";
  else if (!/^[A-Za-z][A-Za-z .'-]*$/.test(name))
    errors.name = "Use letters, spaces, dots or hyphens only.";

  if (!email) errors.email = "Enter an email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Enter a valid email, like name@example.com.";
  else if (students.some((s) => s.email.toLowerCase() === email && s.id !== editingId))
    errors.email = "This email is already registered.";

  if (!values.phone.trim()) errors.phone = "Enter a phone number.";
  else if (!/^[6-9]\d{9}$/.test(values.phone.trim()))
    errors.phone = "Enter a 10-digit mobile number starting with 6-9.";

  if (!values.dob) errors.dob = "Select a date of birth.";
  else {
    const dob = new Date(values.dob);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
    if (dob > today) errors.dob = "Date of birth can't be in the future.";
    else if (age < 15) errors.dob = "Student must be at least 15 years old.";
    else if (age > 70) errors.dob = "Check the date of birth.";
  }

  if (!values.course) errors.course = "Choose a course.";
  if (!values.year) errors.year = "Choose a year.";

  if (values.address.length > 120) errors.address = "Keep the address under 120 characters.";

  return errors;
}
