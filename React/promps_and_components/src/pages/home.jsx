import CourseCard from "../components/CourseCard";
import StudentDetails from "../components/Studentdetails";

const Home = () => {
    
  const Course = {
    Cname: "Java Full Stack Development",
    Cduration: "200 hrs",
  };

  return (
    <>
      <div>This is home page.</div>
      <StudentDetails Name="Harshit" Age="24" />

      <CourseCard Course={Course} />
    </>
  );
};

export default Home;
