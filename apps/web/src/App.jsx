import { Outlet } from "react-router";
import { Header, Footer, Sidebar } from "./components";

function App(){

  return(
    <>
      <div className="h-screen flex flex-col bg-background-main text-white">
        <div className="h-[6vh] flex justify-center border-b pt-1 border-gray-400">
          <Header />
        </div>

        <div className="flex flex-1 min-h-0">
          <div>
            <Sidebar/>
          </div>

          <main className="flex-1 h-full max-w-full overflow-y-auto rounded">
            <Outlet/>
          </main>
        </div>
      </div>
    </>
  )
}

export default App;