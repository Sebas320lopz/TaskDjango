import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { TaskPage } from './pages/TaskPage';
import { TaskFormPage } from './pages/TaskFormPage';
import { Navigation } from './components/Navigation';
import { Toaster } from 'react-hot-toast';

function app() {
  return (

    <BrowserRouter>
      <div className='conteiner mx-auto'>
        <Navigation />
        <Routes>
          <Route path='task/' element={<TaskPage />} />
          <Route path='task/create' element={<TaskFormPage />} />
          <Route path='task/:id' element={<TaskFormPage />} />
        </Routes>
        <Toaster />
      </div>
    </BrowserRouter>
  );
}

export default app;