import { Route, Routes } from "react-router-dom"
import AdminRoutes from "./routes/AdminRoutes"
import RegisterLogin from "./components/common/Login";
import {Toaster} from 'react-hot-toast'


const App = () => {
  return (
    <div>
      <Toaster position="top-right"/>
      <Routes>
        <Route path="/login" element={<RegisterLogin />} />
        <Route path="/admin/*" element={<AdminRoutes />} />
      </Routes>
    </div>
  )
}

export default App