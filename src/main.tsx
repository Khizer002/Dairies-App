import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { makeserver } from './JSON/server.tsx'
import { Provider } from 'react-redux'
import store from './App/store.tsx'

makeserver();
createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
      <App />
  </Provider>
)
