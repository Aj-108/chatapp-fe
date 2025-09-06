const AuthLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-white dark:bg-black text-black dark:text-white">
            {/* <h1>Auth Layout</h1> */}
            <div>{children}</div>
        </div>
    );
};

export default AuthLayout;