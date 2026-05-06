import { useContext, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import ThemeContext from '../context/ThemeContext';

function FormExample() {
  const [validated, setValidated] = useState(false);
  const { theme, setTheme } = useContext(ThemeContext);

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }

    setValidated(true);
  };

  const groupStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '3px',
    width: '100%',
    flexWrap: 'wrap',
  };

  const labelStyle = {
    minWidth: '140px',
    marginBottom: 0,
  };

  const styles = {
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', margin: 'auto', padding: '20px', width: '40%',
    border: '1px solid #0004ff', borderRadius: '10px',
    boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)',
    backgroundColor: theme === 'light' ? '#aacff5' : '#12193e',
    color: theme === 'light' ? '#000' : '#fff'
  };

  return (
    <Form noValidate validated={validated} onSubmit={handleSubmit}
      style={styles}>
        <h1>Create Account</h1>
      ⁡⁢⁣⁢{/* ********************************* username ****************************** */}⁡
      <Form.Group className="mb-1" controlId="validationCustomUsername" style={groupStyle}>
        <Form.Label style={labelStyle}>Username</Form.Label>
        <Form.Control
          type="text"
          placeholder="Username"
          aria-describedby="inputGroupPr⁡⁢⁣epend"
          required />
        <Form.Control.Feedback type="invalid">
          Please choose a username.
        </Form.Control.Feedback>
      </Form.Group>
      ⁡⁢⁣⁢{/* *********************************** email ****************************** */}⁡
      <Form.Group className="mb-1" controlId="formBasicEmail" style={groupStyle}>
        <Form.Label style={labelStyle}>Email Address</Form.Label>
        <Form.Control type="email" placeholder="Enter email" />
        <Form.Control.Feedback type="invalid">
          Please provide a valid email address.
        </Form.Control.Feedback>
      </Form.Group>
      ⁡⁢⁣⁢{/* *********************************** event name ****************************** */}⁡
      <Form.Group className="mb-1" controlId="validationCustomPhone" style={groupStyle}>
        <Form.Label style={labelStyle}>Phone Number</Form.Label>
        <Form.Control type="number" placeholder="Phone Number" required />
        <Form.Control.Feedback type="invalid">Please provide a valid phone number.</Form.Control.Feedback>
      </Form.Group>
      ⁡⁢⁣⁢{/* *********************************** password ****************************** */}⁡
      <Form.Group className="mb-1" controlId="validationCustomPassword" style={groupStyle}>
        <Form.Label style={labelStyle}>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" required />
        <Form.Control.Feedback type="invalid">
          Please provide a password.
        </Form.Control.Feedback>
      </Form.Group>
      ⁡⁢⁣⁢{/****************************** confirm password ****************************** */}⁡
      <Form.Group className="mb-1" controlId="validationCustomConfirmPassword" style={groupStyle}>
        <Form.Label style={labelStyle}>Confirm Password</Form.Label>
        <Form.Control type="password" placeholder="Confirm Password" required />
        <Form.Control.Feedback type="invalid">
          Please confirm your password.
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-1" controlId="validationCustom05">
        <Form.Check
          required
          label="Agree to terms and conditions"
          feedback="You must agree before submitting."
          feedbackType="invalid"
        />
      </Form.Group>
      <div style={{display:'flex' , gap:'10px'}}>
        <Button type="submit">Submit form</Button>
        <Button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Theme</Button>
      </div>
    </Form>
  );
}

export default FormExample;