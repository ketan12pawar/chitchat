import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function LoginChecker() {

    const navigate = useNavigate()
    const location = useLocation()
    const {name, email } = location.state  || {name: "", email: ""}

    useEffect(() => {
        if(name =='' || email == '') {
            navigate("/login")
        }
    }, [])


  return (
    <Chat username={name} useremail={email} />

  );
}

export default LoginChecker
