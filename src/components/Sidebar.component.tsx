export default function SideBarComponent() {
  return (
    <div className="sidebar">
      <h2 className="text-xl font-bold">Sidebar</h2>
      <ul className="list-disc pl-5">
        <li><a href="/dashboard" className="text-blue-500">Dashboard</a></li>
        <li><a href="/scanner" className="text-blue-500">Scanner</a></li>
      </ul>
    </div>
  );
}
