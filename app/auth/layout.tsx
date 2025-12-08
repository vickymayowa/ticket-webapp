import React from 'react';
import Head from 'next/head';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Head>
                <title>Authentication</title>
                <meta name="description" content="Authentication page for the application" />
            </Head>
            <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 sm:p-6">
                <div className="w-full max-w-md bg-white rounded-lg shadow-xl p-8 space-y-6">
                    {children}
                </div>
            </div>
        </>
    );
}
