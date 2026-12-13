export default function DashboardLayout({
  children,  //displays normal page content
  student,
  notices
}) {
  return (
    <div>
      <h1>Student Dashboard</h1>

      <div>
        <div>{student}</div>
        <div>{notices}</div>
      </div>

      {children}
    </div>
  );
}