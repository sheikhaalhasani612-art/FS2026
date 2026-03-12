import { useParams } from "react-router";
import { Col, Container, Row,Button, FormGroup, Form} from "reactstrap";
import { updateUser } from "../Features/UserSlice";
import { userSchemaValidation } from "../Validations/UserValidations";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useDispatch } from "react-redux";
import { useState } from "react";


function UpdateUser(){
    const {user_email, user_name, user_password}= useParams();
    const [name, setname] = useState(user_name);
      const [email, setemail] = useState(user_email);
      const [password, setpassword] = useState(user_password);
       const [confirmPassword, setconfirmPassword] = useState(user_password);
      const dispatch = useDispatch();
      const {
    register,
    handleSubmit, 
    formState: { errors },
  } = useForm({
    resolver: yupResolver(userSchemaValidation), 
  });
      const handleUpdate=()=>{
        alert("clicked");
        const UsersData = {
            name:name,
            email:email,
            password:password,
        };
        dispatch(updateUser(UsersData)); 
        alert("Updated");
      }
      
    return(
        <Container>
            <Row className="formrow">
        <Col className="columndiv1" md={6}>
          <form onSubmit={handleSubmit(handleUpdate)}>
            <FormGroup>
              <Row>
                <input
                id="name"
                name="name"
                placeholder="Enter Your Name"
                type="text"
                
                {...register("name",{value:name,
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
                {...register("email",{value:email,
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
               
                {...register("password",{value:password,
                    onChange: (e) => setpassword(e.target.value),
                  })} 
              />
              <p className="error">{errors.password?.message}</p>
                </Row>
                <Row>
                <input
                id="Password"
                name="confirmPassword"
                placeholder="Enter Your Password"
                type="password"
               
                {...register("confirmPassword",{value:confirmPassword,
                    onChange: (e) => setconfirmPassword(e.target.value),
                  })} 
              />
              <p className="error">{errors.confirmPassword?.message}</p>
                </Row>
              <Row><Button color= "primary" type="submit" className="button"
              >
             Update
            </Button></Row>
              
              
            </FormGroup>
            </form>
        </Col>
      </Row>
        </Container>
    )
}

export default UpdateUser;