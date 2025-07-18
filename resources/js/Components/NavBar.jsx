import React from "react";
import { Link, usePage } from '@inertiajs/react';
import {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
    Menu,
    MenuButton,
    MenuItem,
    MenuItems
} from '@headlessui/react';
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline';

const navigation = [
    { name: 'Home', href: '/', current: true },
    { name: 'About Us', href: '/about', current: false },
    { name: 'Products', href: '/products', current: false },
];

function classNames(...classes) {
    return classes.filter(Boolean).join(' ');
}

export default function NavBar() {
    const { url, props } = usePage();
    const user = props.auth?.user;

    return (
        <Disclosure as="nav" className="bg-gradient-to-r from-white via-indigo-20 to-indigo-50 shadow-sm z-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="relative flex h-16 items-center justify-between">
                    <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                        <DisclosureButton className="inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            <Bars3Icon className="block h-6 w-6 data-[open]:hidden" aria-hidden="true" />
                            <XMarkIcon className="hidden h-6 w-6 data-[open]:block" aria-hidden="true" />
                        </DisclosureButton>
                    </div>

                    <div className="flex flex-1 items-center justify-center sm:justify-start">
                        <div className="absolute left-1/2 transform -translate-x-1/2 sm:static sm:translate-x-0 flex flex-shrink-0 items-center">
                            <Link href="/" aria-label="Home">
                                <img
                                    src="/images/logo.png"
                                    alt="Urban Turban"
                                    className="h-14 w-auto max-h-16 object-contain cursor-pointer"
                                />
                            </Link>
                        </div>



                        <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={classNames(
                                        url === item.href
                                            ? 'text-indigo-600 border-indigo-600'
                                            : 'text-gray-900 hover:text-indigo-600 border-transparent hover:border-indigo-300',
                                        'inline-flex items-center border-b-2 px-1 pt-1 text-sm font-medium transition'
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}

                            {!user && (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="inline-flex items-center border-b-2 border-transparent px-1 pt-1 text-sm font-medium text-gray-900 hover:border-indigo-300 hover:text-indigo-600"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="inline-flex items-center border-b-2 border-transparent px-1 pt-1 text-sm font-medium text-gray-900 hover:border-indigo-300 hover:text-indigo-600"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                        <button
                            type="button"
                            className="rounded-full bg-white p-1 text-gray-700 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <span className="sr-only">View notifications</span>
                            <BellIcon className="h-6 w-6" aria-hidden="true" />
                        </button>

                        {user && (
                            <Menu as="div" className="relative ml-3">
                                <div>
                                    <MenuButton className="flex rounded-full bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                                        <img
                                            className="h-8 w-8 rounded-full"
                                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
                                            alt=""
                                        />
                                    </MenuButton>
                                </div>
                                <MenuItems className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-md ring-1 ring-black/5 focus:outline-none">
                                    <MenuItem>
                                        <Link
                                            href={route('profile.edit')}
                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                        >
                                            Your Profile
                                        </Link>
                                    </MenuItem>
                                    <MenuItem>
                                        <Link
                                            href="#"
                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                        >
                                            Settings
                                        </Link>
                                    </MenuItem>
                                    <MenuItem>
                                        <Link
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                        >
                                            Sign out
                                        </Link>
                                    </MenuItem>
                                </MenuItems>
                            </Menu>
                        )}
                    </div>
                </div>
            </div>

            <DisclosurePanel className="sm:hidden">
                <div className="space-y-1 px-4 pt-2 pb-3">
                    {navigation.map((item) => (
                        <DisclosureButton
                            key={item.name}
                            as={Link}
                            href={item.href}
                            className={classNames(
                                url === item.href
                                    ? 'bg-indigo-50 text-indigo-700'
                                    : 'text-gray-700 hover:bg-indigo-50 hover:text-indigo-700',
                                'block rounded-md px-3 py-2 text-base font-medium'
                            )}
                        >
                            {item.name}
                        </DisclosureButton>
                    ))}
                    {!user && (
                        <>
                            <DisclosureButton
                                as={Link}
                                href={route('login')}
                                className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
                            >
                                Login
                            </DisclosureButton>
                            <DisclosureButton
                                as={Link}
                                href={route('register')}
                                className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
                            >
                                Register
                            </DisclosureButton>
                        </>
                    )}
                </div>
            </DisclosurePanel>
        </Disclosure>
    );
}
