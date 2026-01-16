import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Link } from 'react-router-dom';

function Login() {
  return (
    <Container fluid className="vh-100 d-flex align-items-center justify-content-center tm-10 bm-10">
      <Row>
        <Col>
          <Card style={{ width: '22rem' }} className="p-3 shadow">
            <Card.Body>
              <Card.Title className="text-center mb-20 b" >
                Login
              </Card.Title>

              <Form>
                <Form.Group className="mb-10" controlId="formBasicEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" />
                </Form.Group>

                <Form.Group className="mb-10" controlId="formBasicPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Password" />
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100">
                  Login
                </Button>
              </Form>
              <Button as={Link} to="/register" variant="secondary" className="w-100 mt-3">
                Register
              </Button>

            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;
