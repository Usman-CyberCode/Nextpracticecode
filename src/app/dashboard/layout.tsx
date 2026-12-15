export default function DashboardLayout({
    children,
    analytics,
    notifications,
}: {
    children: React.ReactNode;
    analytics: React.ReactNode;
    notifications: React.ReactNode;
}) {
    return (
        <div>
            <h1>My Dashboard</h1>

            <section>
                {children}
            </section>

            <section>
                {analytics}
            </section>

            <section>
                {notifications}
            </section>
        </div>
    );
}