import { Col, Container, Row } from "reactstrap";
import { FormGroup, Label, Input, Form, Button} from "reactstrap";
import * as yup from "yup";
import { userSchemaValidation } from "../Validations/UserValidations";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { addUser, deleteUser } from "../Features/UserSlice";
import { Link } from "react-router-dom";

const Register = () => {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit, 
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userSchemaValidation), 
  });
    const onSubmit = (data) => {
      try{
        const userData = {
        name: data.name,
        email: data.email,
        password: data.password,
      };

      console.log("Form Data", data);
      alert("Registration is Successful!");
      dispatch(addUser(userData));
    }
      catch{
        console.log("Error");
      }
     
  };
   const handleDelete = (email) => {
    dispatch(deleteUser(email));
   }
const userList = useSelector((state) => state.users.value);
const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");

  return (
    <Container>
      <Row className="formrow">
        <Col className="columndiv1" md={6}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FormGroup>
              <Row>
                <input
                id="name"
                name="name"
                placeholder="Enter Your Name"
                type="text"
                {...register("name",{
                    onChange: (e) => setname(e.target.value),
                  })} 
              />
              <p className="error">{errors.name?.message}</p>
                </Row>
              <Row>
                <input
                id="Email"
                name="email"
                placeholder="Enter Your Email"
                type="email"
                {...register("email",{
                    onChange: (e) => setemail(e.target.value),
                  })} 
              />
              <p className="error">{errors.email?.message}</p>
                </Row>

              <Row>
                <input
                id="Password"
                name="password"
                placeholder="Enter Your Password"
                type="password"
                {...register("password",{
                    onChange: (e) => setpassword(e.target.value),
                  })} 
              />
              <p className="error">{errors.password?.message}</p>
                </Row>
              <Row>
                <input
                id="Password"
                name="password"
                placeholder="Confirm Your Password"
                type="password"
                {...register("confirmPassword",{
                    onChange: (e) => setconfirmPassword(e.target.value),
                  })} 
              />
              <p className="error">{errors.confirmPassword?.message}</p>
                </Row>
              <Row><Button>
              Register
            </Button></Row>
              
              
            </FormGroup>
            </form>
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          List of Users
          <table>
            <tbody>
              {userList.map((user) => (
                <tr key={user.email}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.password}</td>
                  <td><Button onClick={()=>handleDelete(user.email)}>delete</Button></td>
                  <td><Link to={`/update/${user.email}/${user.name}/${user.password}`}>
                      <Button>Updae User</Button>
                    </Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Col>

      </Row>
    </Container>
  );
};

export default Register;
