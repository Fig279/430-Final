import { createRoot } from 'react-dom/client';
import helper from './helper.js';
import { inputClass, labelClass, primaryButton, panelClass } from './styles.js';

// login form submit
const handleLogin = (e) => {
    e.preventDefault();
    helper.hideError();

    const username = e.target.querySelector('#user').value;
    const pass = e.target.querySelector('#pass').value;

    if(!username || !pass) {
        helper.handleError('Username or password is empty!');
        return false;
    }

    helper.sendPost(e.target.action, {username, pass});
    return false;
};

// signup form submit
const handleSignup = (e) => {
    e.preventDefault();
    helper.hideError();

    const username = e.target.querySelector('#user').value;
    const pass = e.target.querySelector('#pass').value;
    const pass2 = e.target.querySelector('#pass2').value;

    if(!username || !pass || !pass2) {
        helper.handleError('All fields are required!');
        return false;
    }

    if(pass !== pass2) {
        helper.handleError('Passwords do not match!');
        return false;
    }

    helper.sendPost(e.target.action, {username, pass, pass2});

    return false;
};

// login form component
const LoginWindow = () => {
    return (
        <form id="loginForm"
            name="loginForm"
            onSubmit={handleLogin}
            action="/login"
            method="POST"
            className={`${panelClass} space-y-4`}
        >
            <div>
                <h1 className="text-xl font-semibold text-slate-900">Welcome back</h1>
                <p className="mt-1 text-sm text-slate-600">Pick up where your job search left off</p>
            </div>
            <div>
                <label className={labelClass} htmlFor="user">Username</label>
                <input className={`${inputClass} mt-1`} id="user" type="text" name="username" />
            </div>
            <div>
                <label className={labelClass} htmlFor="pass">Password</label>
                <input className={`${inputClass} mt-1`} id="pass" type="password" name="pass" />
            </div>
            <input className={`${primaryButton} w-full cursor-pointer`} type="submit" value="Sign in" />
        </form>
    );
};

// signup form component
const SignupWindow = () => {
    return (
        <form id="signupForm"
            name="signupForm"
            onSubmit={handleSignup}
            action="/signup"
            method="POST"
            className={`${panelClass} space-y-4`}
        >
            <div>
                <h1 className="text-xl font-semibold text-slate-900">Create your account</h1>
                <p className="mt-1 text-sm text-slate-600">Track every application in one place</p>
            </div>
            <div>
                <label className={labelClass} htmlFor="user">Username</label>
                <input className={`${inputClass} mt-1`} id="user" type="text" name="username" />
            </div>
            <div>
                <label className={labelClass} htmlFor="pass">Password</label>
                <input className={`${inputClass} mt-1`} id="pass" type="password" name="pass" />
            </div>
            <div>
                <label className={labelClass} htmlFor="pass2">Confirm password</label>
                <input className={`${inputClass} mt-1`} id="pass2" type="password" name="pass2" />
            </div>
            <input className={`${primaryButton} w-full cursor-pointer`} type="submit" value="Sign up" />
        </form>
    );
};

// switch between login and signup without reloading the page
const init = () => {
    const loginButton = document.getElementById('loginButton');
    const signupButton = document.getElementById('signupButton');

    const root = createRoot(document.getElementById('content'));

    loginButton.addEventListener('click', (e) => {
        e.preventDefault();
        root.render( <LoginWindow /> );
        return false;
    });

    signupButton.addEventListener('click', (e) => {
        e.preventDefault();
        root.render( <SignupWindow /> );
        return false;
    });

    root.render( <LoginWindow /> );
};

window.onload = init;
