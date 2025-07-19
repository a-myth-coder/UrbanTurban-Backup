import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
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
                        <h2 className="text-4xl font-extrabold">Welcome Back 👋</h2>
                        <p className="text-lg font-light">
                            Sign in to your <strong>UrbanTurban</strong> account to access exclusive drops and more.
                        </p>
                        <img src="/images/logo.png" alt="UrbanTurban Logo" className="w-20 h-20 mx-auto opacity-90" />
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

                            <PrimaryButton className="w-full justify-center" disabled={processing}>
                                Log in
                            </PrimaryButton>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
