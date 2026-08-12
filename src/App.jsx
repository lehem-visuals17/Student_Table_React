import Navbar from "./components/Navbar";
import StudentTable from "./components/StudentTable";
import { Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { Table } from "antd";
function App() {
  return (
    <div className="mini-h-screen bg-gray-100 p-8">
      <Navbar />
      <StudentTable />
      <Button type="primary" icon={<PlusOutlined />}>
        Add student
      </Button>
    </div>
  );
}
export default App;
