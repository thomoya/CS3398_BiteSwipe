import './signup.css';

export default function SignUp() {
    return (
        <body className="signup-page">
            <div className="signup-container">
                <h1><b>SIGN UP</b></h1>
                <form>
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input type="email" id="email" name="email" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input type="password" id="password" name="password" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="confirm-password">Confirm Password:</label>
                        <input type="password" id="confirm-password" name="confirm-password" required />
                    </div>
                    <button type="submit">Sign up</button>
                </form>
            </div>
        </body>
    );
}