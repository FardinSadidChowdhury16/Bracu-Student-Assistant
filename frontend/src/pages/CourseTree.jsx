// frontend/src/pages/CourseTree.jsx

import { useMemo, useState } from 'react';

const courseTree = [
  {
    year: 'Year 1',
    semesters: [
      {
        name: 'Semester 1',
        courses: [
          { code: 'CSE110', title: 'Programming Language I' },
          { code: 'MAT120', title: 'Calculus I' },
          { code: 'ENG091', title: 'English Fundamentals' },
          { code: 'PHY111', title: 'Physics I' },
        ],
      },
      {
        name: 'Semester 2',
        courses: [
          { code: 'CSE111', title: 'Programming Language II', prereq: ['CSE110'] },
          { code: 'MAT215', title: 'Linear Algebra' },
          { code: 'ENG101', title: 'English Composition' },
          { code: 'PHY112', title: 'Physics II', prereq: ['PHY111'] },
        ],
      },
      {
        name: 'Semester 3',
        courses: [
          { code: 'CSE220', title: 'Data Structures', prereq: ['CSE111'] },
          { code: 'CSE221', title: 'Algorithms', prereq: ['CSE220'] },
          { code: 'STA201', title: 'Statistics' },
          { code: 'CSE230', title: 'Discrete Mathematics' },
        ],
      },
    ],
  },
  {
    year: 'Year 2',
    semesters: [
      {
        name: 'Semester 4',
        courses: [
          { code: 'CSE250', title: 'Digital Logic Design' },
          { code: 'CSE251', title: 'Electronic Devices & Circuits' },
          { code: 'CSE260', title: 'Computer Architecture', prereq: ['CSE250'] },
          { code: 'CSE330', title: 'Database Systems', prereq: ['CSE220'] },
        ],
      },
      {
        name: 'Semester 5',
        courses: [
          { code: 'CSE321', title: 'Operating Systems', prereq: ['CSE260'] },
          { code: 'CSE331', title: 'Networks', prereq: ['CSE260'] },
          { code: 'CSE340', title: 'Software Engineering' },
          { code: 'CSE370', title: 'System Analysis & Design' },
        ],
      },
      {
        name: 'Semester 6',
        courses: [
          { code: 'CSE420', title: 'Compiler Design', prereq: ['CSE221'] },
          { code: 'CSE421', title: 'Computer Graphics' },
          { code: 'CSE460', title: 'Machine Learning (Intro)' },
          { code: 'CSE470', title: 'Web Development' },
        ],
      },
    ],
  },
  {
    year: 'Year 3',
    semesters: [
      {
        name: 'Semester 7',
        courses: [
          { code: 'CSE471', title: 'Mobile App Development' },
          { code: 'CSE480', title: 'Artificial Intelligence' },
          { code: 'CSE490', title: 'Cyber Security Basics' },
          { code: 'CSE4XX', title: 'Elective I' },
        ],
      },
      {
        name: 'Semester 8',
        courses: [
          { code: 'CSE4XY', title: 'Elective II' },
          { code: 'CSE4XZ', title: 'Elective III' },
          { code: 'CSE400', title: 'Research Methodology' },
          { code: 'CSE4AA', title: 'Project / Lab Course' },
        ],
      },
      {
        name: 'Semester 9',
        courses: [
          { code: 'CSE4BB', title: 'Project I' },
          { code: 'CSE4CC', title: 'Internship / Industrial Training' },
          { code: 'CSE4DD', title: 'Elective IV' },
          { code: 'CSE4EE', title: 'Elective V' },
        ],
      },
    ],
  },
  {
    year: 'Year 4',
    semesters: [
      {
        name: 'Semester 10',
        courses: [
          { code: 'CSE499', title: 'Capstone / Thesis I' },
          { code: 'CSE4FF', title: 'Elective VI' },
          { code: 'CSE4GG', title: 'Elective VII' },
          { code: 'CSE4HH', title: 'Elective VIII' },
        ],
      },
      {
        name: 'Semester 11',
        courses: [
          { code: 'CSE500', title: 'Capstone / Thesis II' },
          { code: 'CSE4II', title: 'Elective IX' },
          { code: 'CSE4JJ', title: 'Elective X' },
          { code: 'CSE4KK', title: 'Elective XI' },
        ],
      },
      {
        name: 'Semester 12',
        courses: [
          { code: 'CSE510', title: 'Final Project / Thesis Defense' },
          { code: 'CSE4LL', title: 'Elective XII' },
          { code: 'CSE4MM', title: 'Professional Development' },
          { code: 'CSE4NN', title: 'Seminar / Viva' },
        ],
      },
    ],
  },
];

function CourseTree() {
  const [activeYear, setActiveYear] = useState(courseTree[0].year);
  const [activeSemester, setActiveSemester] = useState(courseTree[0].semesters[0].name);

  const yearData = useMemo(
    () => courseTree.find((y) => y.year === activeYear),
    [activeYear]
  );

  const semesterData = useMemo(
    () => yearData?.semesters.find((s) => s.name === activeSemester),
    [yearData, activeSemester]
  );

  return (
    <div className="page">
      <h1 className="page-title">Course Tree</h1>
      <p className="page-subtitle">
        4 years × 3 semesters. Each semester shows 4 recommended courses (sample guidance).
      </p>

      <section className="section-card">
        {/* Year tabs */}
        <div className="course-tabs">
          {courseTree.map((y) => (
            <button
              key={y.year}
              type="button"
              className={'course-tab ' + (y.year === activeYear ? 'active' : '')}
              onClick={() => {
                setActiveYear(y.year);
                setActiveSemester(y.semesters[0].name);
              }}
            >
              {y.year}
            </button>
          ))}
        </div>

        {/* Semester tabs */}
        <div className="course-tabs" style={{ marginTop: 6 }}>
          {yearData?.semesters.map((s) => (
            <button
              key={s.name}
              type="button"
              className={'course-tab ' + (s.name === activeSemester ? 'active' : '')}
              onClick={() => setActiveSemester(s.name)}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 14 }}>
          <h2 style={{ marginTop: 0, marginBottom: 10 }}>
            {activeYear} — {activeSemester} (4 courses)
          </h2>

          <div className="course-grid">
            {semesterData?.courses.map((c) => (
              <div key={c.code} className="course-card">
                <div className="course-card-top">
                  <span className="course-code">{c.code}</span>
                  <span className="course-credits">Course</span>
                </div>
                <h3 className="course-title">{c.title}</h3>

                {c.prereq?.length ? (
                  <p className="course-prereq">
                    <strong>Prerequisite:</strong> {c.prereq.join(', ')}
                  </p>
                ) : (
                  <p className="course-prereq muted">No prerequisite</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default CourseTree;