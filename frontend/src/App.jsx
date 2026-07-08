import { useEffect } from "react";
import VehiculeForm from "./components/forms/VehiculeForm";
import SideBar from "./components/layout/SideBar";
import TopBar from "./components/layout/TopBar";
import Badge from "./components/ui/Badge";
import { getUsers } from "./api/usersApi";
function App() {
  useEffect(() => {
    getUsers().then((data) => console.log(data));
  }, []);
  return (
    <>
      <div className="flex min-h-screen">
        <SideBar />
        <div className="flex-1 min-w-0 flex flex-col">
          <TopBar />
          <Badge type={"active"}></Badge>
          <Badge type={"inactive"}></Badge>
          <Badge type={"warning"}></Badge>
          <Badge type={"error"}></Badge>
          <Badge type={"pending"}></Badge>
          <Badge type={"processing"}></Badge>
          <Badge type={"cancelled"}></Badge>
        </div>
      </div>
      <VehiculeForm/>
    </>
  );
}

export default App;
