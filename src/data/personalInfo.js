export const personalInfo = {
  name: 'Sonika Khatri', email: 'sonikakc985@gmail.com', github: 'https://github.com/sonika45', linkedin: '',
  resume: '/downloads/sonika-khatri-resume.pdf', photo: '',
};
export const projects = [
  { title: 'Book Recommendation System', type: 'NATURAL LANGUAGE PROCESSING', description: 'Finding your next great read with machine learning. A content-based recommendation system that connects books through their titles and authors.', tags: ['Python', 'Scikit-learn', 'TF-IDF', 'Streamlit'], visual: 'books', github: '', demo: '' },
  { title: 'Marks Prediction System', type: 'PREDICTIVE MACHINE LEARNING', description: 'Exploring how academic data can help predict student marks and uncover meaningful patterns in learning.', tags: ['Machine Learning', 'Academic Data'], visual: 'marks', github: '', demo: '' },
  { title: 'Student Risk Prediction', type: 'MACHINE LEARNING FOR EDUCATION', description: 'Analyzing student information to identify potential academic risk categories and support informed decisions.', tags: ['Machine Learning', 'Data Analysis'], visual: 'risk', github: '', demo: '' },
];
export function validateContact(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!values.subject.trim()) errors.subject = 'Please enter a subject.';
  if (!values.message.trim()) errors.message = 'Please enter a message.';
  return errors;
}
