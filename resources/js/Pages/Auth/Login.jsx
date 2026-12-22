
import '../../../css/app.css';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Login" />

            <div className="login-container">
                <div className="login-card">

                    <div className="login-header">
                        <h2>Welcome Back!</h2>
                        <p>Login to your account</p>
                    </div>

                    {status && (
                        <div className="success-message">
                            {status}
                        </div>
                    )}

                    <form onSubmit={submit}>

                        <div className="form-group">
                            <label>Email Address</label>

                            <input
                                type="email"
                                className="form-control"
                                placeholder="Enter your email"
                                value={data.email}
                                onChange={(e) =>
                                    setData('email', e.target.value)
                                }
                            />

                            {errors.email && (
                                <small className="error">
                                    {errors.email}
                                </small>
                            )}
                        </div>

                        <div className="form-group">
                            <label>Password</label>

                            <input
                                type="password"
                                className="form-control"
                                placeholder="Enter your password"
                                value={data.password}
                                onChange={(e) =>
                                    setData('password', e.target.value)
                                }
                            />

                            {errors.password && (
                                <small className="error">
                                    {errors.password}
                                </small>
                            )}
                        </div>

                        <div className="remember-row">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={data.remember}
                                    onChange={(e) =>
                                        setData('remember', e.target.checked)
                                    }
                                />
                                Remember me
                            </label>

                            {canResetPassword && (
                                <Link href={route('password.request')}>
                                    Forgot Password?
                                </Link>
                            )}
                        </div>

                        <button
                            type="submit"
                            className="login-btn"
                            disabled={processing}
                        >
                            {processing ? 'Logging in...' : 'Login'}
                        </button>

                    </form>

                    <div className="register-link">
                        Don't have an account?
                        <Link href={route('register')}> Register Now</Link>
                    </div>

                </div>
            </div>
        </>
    );
}
