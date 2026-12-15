export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div>
            <header>
                <h1>My Auth Website</h1>
            </header>

            <main>
                {children}
            </main>
        </div>
    );
}