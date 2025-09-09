import React from "react";
import PropTypes from "prop-types";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

export const LoginForm = ({
  handleOnChange,
  handleOnSubmit,
  formSwitcher,
  email,
  password,   // ✅ use password consistently
}) => {
  return (
    <Container fluid className="justify-content-center align-items-center">
      <Row>
        <Col>
          <h1 className="text-center text-info mb-1">Client Login</h1>
          <hr />

          <Form autoComplete="off" onSubmit={handleOnSubmit}>
            <Form.Group className="mb-1">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={email}
                onChange={handleOnChange}
                placeholder="Enter Email"
                required
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={password}   // ✅ fixed prop name
                onChange={handleOnChange}
                placeholder="Password"
                required
              />
            </Form.Group>

            <Button type="submit">Login</Button>
          </Form>
          <hr />
        </Col>
      </Row>

      <Row>
        <Col>
          <a href="#!" onClick={() => formSwitcher("reset")}>
            {/* ✅ fixed "rest" → "reset" */}
            Forget Password?
          </a>
        </Col>
      </Row>
    </Container>
  );
};

LoginForm.propTypes = {
  handleOnChange: PropTypes.func.isRequired,
  handleOnSubmit: PropTypes.func.isRequired,
  formSwitcher: PropTypes.func.isRequired,
  email: PropTypes.string.isRequired,
  password: PropTypes.string.isRequired, // ✅ fixed prop name
};
