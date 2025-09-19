function Login() {
    return (
        <div style={{width:"300px",margin:"50px auto",padding:'20px',border:"5px black solid",borderRadius:"15px"}}>
            <h1>This is Login Page</h1>
            <form>
               

                <label>Email</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    style={{padding:"5px",textAlign:"center",margin:"15px",}}
                    required
                />
                <br></br>
                <label>Password</label>
                <input
                    type="password"
                    placeholder="Enter your password"
                    required
                     style={{padding:"5px",textAlign:"center",margin:"15px",}}
                />
                <br></br>
                <button type="submit">Login</button>
            </form>
        </div>
    )
}
export default Login;