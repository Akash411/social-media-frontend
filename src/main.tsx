import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { AppProvider } from './Context.tsx'
import { BrowserRouter } from "react-router-dom";
import { ConfigProvider } from 'antd';

ReactDOM.createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
    <ConfigProvider>
    <AppProvider>
    <App />
    </AppProvider>
    </ConfigProvider>
    </BrowserRouter>
)
