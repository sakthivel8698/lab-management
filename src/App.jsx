import { useState } from 'react'
import './App.css'
import { Provider } from 'react-redux'
import { store } from './app/store'
import Dashboard from './pages/Dashboard'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Provider store={store}>
          <Dashboard />
          <ToastContainer />
      </Provider>
    </>
  )
}

export default App