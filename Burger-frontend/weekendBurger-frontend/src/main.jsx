import {Provider} from 'react-redux';
import store from "./components/store.jsx"
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
     <App />
  </Provider>
)
   
  

