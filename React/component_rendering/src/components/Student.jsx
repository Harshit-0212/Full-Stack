const Student = () => {
  const Subjects = ["HTML", "REACT", "BOOTSTRAP", "JS", "CSS"];

  const studentData = [
    {
      name: "abc",
      subject: "html",
    },
    {
      name: "def",
      subject: "css",
    },
    {
      name: "ghi",
      subject: "react",
    },
    {
      name: "jkl",
      subject: "bootstrap",
    },
  ];
  return (
    <>
      <div>Student</div>
      <div>{Subjects[0]}</div>
      <div>{Subjects[1]}</div>
      <div>{Subjects[2]}</div>
      <div>{Subjects[3]}</div>
      <div>{Subjects[4]}</div>

      <ul>
        {studentData.map((item, idx) => (
          <li key={idx}>
            {item.name} learning {item.subject}
          </li>
        ))}
      </ul>
    </>
  );
};

export default Student;
