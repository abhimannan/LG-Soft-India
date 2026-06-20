

function Login() {
    return(
        <>
            <h2>User Login Page</h2>
            <form action="/UserDashboard">
                <input type="text" name="name"/>
                <input type="password" name="password"/>
                <button type="submit">Click here to login</button>
            </form>
        </>
    )
}

export default Login;