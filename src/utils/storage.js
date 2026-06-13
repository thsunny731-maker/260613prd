const STUDENTS_KEY = 'random_presenter_students';
const SECRET_KEY = 'random_presenter_secrets';
const HISTORY_KEY = 'random_presenter_history';

export const getStudents = () => {
  const data = localStorage.getItem(STUDENTS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveStudents = (students) => {
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
};

export const getSecretQueue = () => {
  const data = localStorage.getItem(SECRET_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveSecretQueue = (queue) => {
  localStorage.setItem(SECRET_KEY, JSON.stringify(queue));
};

export const getHistory = () => {
  const data = localStorage.getItem(HISTORY_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveHistory = (history) => {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
};
