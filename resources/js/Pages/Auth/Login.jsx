import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => reset('password');
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <>
            <Head title="Log in" />
            <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-white">
                {/* Left side with brand */}
                <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-600 p-10 text-white">
                    <div className="text-center max-w-md space-y-4">
                        <h2 className="text-4xl font-extrabold">
                            Welcome Back <span className="wave">👋</span>
                        </h2>
                        <p className="text-lg font-light">
                            Sign in to your <strong>UrbanTurban</strong> account to access exclusive drops and more.
                        </p>
                        <img
                            src="/images/logo.png"
                            alt="UrbanTurban Logo"
                            className="w-20 h-20 mx-auto opacity-90"
                        />
                    </div>
                </div>

                {/* Right side login form */}
                <div className="flex items-center justify-center px-6 py-12">
                    <div className="w-full max-w-md space-y-6">
                        <div className="text-center">
                            <h2 className="text-3xl font-bold text-gray-900">Sign in to your account</h2>
                            <p className="mt-2 text-sm text-gray-600">
                                Don’t have an account?{' '}
                                <Link
                                    href={route('register')}
                                    className="text-indigo-600 hover:underline font-medium"
                                >
                                    Register
                                </Link>
                            </p>
                        </div>

                        {status && (
                            <div className="text-sm text-green-600 font-medium">{status}</div>
                        )}

                        <form onSubmit={submit} className="space-y-5">
                            <div>
                                <InputLabel htmlFor="email" value="Email" />
                                <TextInput
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    className="mt-1 block w-full"
                                    autoComplete="username"
                                    isFocused={true}
                                    onChange={(e) => setData('email', e.target.value)}
                                />
                                <InputError message={errors.email} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="password" value="Password" />
                                <TextInput
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    className="mt-1 block w-full"
                                    autoComplete="current-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                />
                                <InputError message={errors.password} className="mt-2" />
                            </div>

                            <div className="flex items-center justify-between">
                                <label className="flex items-center text-sm">
                                    <Checkbox
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                    />
                                    <span className="ml-2 text-sm text-gray-600">Remember me</span>
                                </label>

                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className="text-sm text-indigo-600 hover:underline"
                                    >
                                        Forgot password?
                                    </Link>
                                )}
                            </div>

                            <PrimaryButton
                                className="w-full justify-center"
                                disabled={processing}
                            >
                                Log in
                            </PrimaryButton>
                        </form>

                        {/* Divider */}
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-gray-200" />
                            </div>
                            <div className="relative flex justify-center">
                                <span className="bg-white px-3 text-xs sm:text-sm text-gray-500">
                                    Or continue with
                                </span>
                            </div>
                        </div>

                        {/* Google Login button */}
                        <a
                            href="/auth/google"
                            className="w-full inline-flex items-center justify-center gap-3 px-4 h-11 sm:h-12 border border-gray-300 rounded-lg shadow-sm text-gray-700 bg-white hover:bg-gray-50 active:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            aria-label="Login with Google"
                        >
                            {/* Google G logo SVG */}
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 48 48"
                                width="20"
                                height="20"
                                aria-hidden="true"
                            >
                                <path
                                    fill="#FFC107"
                                    d="M43.6 20.5H42V20H24v8h11.3C33.8 31.7 29.3 35 24 35c-7 0-12.7-5.7-12.7-12.7S17 9.7 24 9.7c3.2 0 6.2 1.2 8.5 3.3l5.7-5.7C34.6 3.5 29.6 1.5 24 1.5 11.6 1.5 1.5 11.6 1.5 24S11.6 46.5 24 46.5 46.5 36.4 46.5 24c0-1.1-.1-2.2-.4-3.5z"
                                />
                                <path
                                    fill="#FF3D00"
                                    d="M6.3 14.7l6.6 4.8C14.6 16 19 13 24 13c3.2 0 6.2 1.2 8.5 3.3l5.7-5.7C34.6 3.5 29.6 1.5 24 1.5 15 1.5 7.4 6.7 3.6 14.1z"
                                />
                                <path
                                    fill="#4CAF50"
                                    d="M24 46.5c5.2 0 10-2 13.6-5.3l-6.3-5.2c-2.1 1.4-4.8 2.3-7.3 2.3-5.3 0-9.8-3.4-11.4-8.1l-6.6 5.1C8 41.7 15.3 46.5 24 46.5z"
                                />
                                <path
                                    fill="#1976D2"
                                    d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.2-3.6 5.7-6.8 7.1l6.3 5.2c3.7-3.4 5.7-8.3 5.7-13.8 0-1.1-.1-2.2-.4-3.5z"
                                />
                            </svg>
                            <span className="font-medium text-sm sm:text-base">Login with Google</span>
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}
