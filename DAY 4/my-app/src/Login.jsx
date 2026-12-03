import { useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  function handleLogin() {
    navigate('/Attendance')
  }

  return (
    <main>
      <h1>Login Page</h1>
      <button type="button" onClick={handleLogin}>
        Login
      </button>
    </main>
  )
}

export default Login;