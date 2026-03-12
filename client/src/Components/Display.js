import { Col, Container, Row,Button} from "reactstrap";
import { useSelector, useDispatch} from "react-redux";
import { Link } from "react-router-dom";
import { deleteUser } from "../Features/UserSlice";
const Display=()=>{
    const userList = useSelector((state) => state.users.value);
    const dispatch = useDispatch();
    const handleDelete = (email) => {
        dispatch(deleteUser(email));
       }
    return(
        <Container>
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
    
}
export default Display;