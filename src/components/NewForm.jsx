import { useContext, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import ThemeContext from '../context/ThemeContext';

function FormExample() {
  const [validated, setValidated] = useState(false);

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }

    setValidated(true);
  };
    const { theme, setTheme } = useContext(ThemeContext);
    
    const styles = {
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', margin: 'auto', padding: '20px', 
        border: '1px solid #0004ff',borderRadius: '10px', 
        boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)',
        backgroundColor:theme === 'light' ? '#aacff5' : '#12193e', 
        color : theme === 'light' ? '#000' : '#fff'
    };

  return (
    <Form noValidate validated={validated} onSubmit={handleSubmit} 
        style={styles}>
            <Form.Group className="mb-3" controlId="validationCustomUsername">
        <Form.Label>Username</Form.Label>
        <InputGroup hasValidation>
          <InputGroup.Text id="inputGroupPrepend">@</InputGroup.Text>
          <Form.Control
            type="text"
            placeholder="Username"
            aria-describedby="inputGroupPrepend"
            required
          />
          <Form.Control.Feedback type="invalid">
            Please choose a username.
          </Form.Control.Feedback>
        </InputGroup>
      </Form.Group>

    <Form.Group className="mb-3" controlId="validationCustom03">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" required />
        <Form.Control.Feedback type="invalid">
          Please provide a password.
        </Form.Control.Feedback>
    </Form.Group>
    
    <Form.Group className="mb-3" controlId="validationCustom04">
      <Form.Label>Confirm Password</Form.Label>
      <Form.Control type="password" placeholder="Confirm Password" required />
      <Form.Control.Feedback type="invalid">
        Please confirm your password.
      </Form.Control.Feedback>
    </Form.Group>

      <Form.Group className="mb-3">
        <Form.Check
          required
          label="Agree to terms and conditions"
          feedback="You must agree before submitting."
          feedbackType="invalid"
        />
      </Form.Group>
      <Button type="submit">Submit form</Button>
      <Button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Toggle Theme</Button>
    </Form>
  );
}

export default FormExample;