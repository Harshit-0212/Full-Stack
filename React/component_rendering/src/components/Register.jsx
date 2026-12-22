const Register = () => {
  function takeinput(e) {
    console.log(e.target.value);
    console.log(e.type);
    console.log(e.target);
    console.log(e.currenttarget);
  }

  let a = 10;

  return (
    <>
      <div>Register</div>
      <input type="text" name="sometext" onChange={takeinput} />

      {a === 10 ? <p>value of a is {a}</p> : <p>A for Apple</p>}
      
    </>
  );
};

export default Register;
