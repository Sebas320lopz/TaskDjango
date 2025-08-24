import { use, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {createTask, deleteTask, getTask, updateTask} from '../api/Taks.api';
import {useNavigate, useParams} from 'react-router-dom';
import { toast } from 'react-hot-toast';

export function  TaskFormPage() {
  const { register, handleSubmit, formState:{errors}, setValue} = useForm();
  const navigate = useNavigate();
  const params = useParams();

  const onSumbit = handleSubmit( async (data) =>{
    if (params.id) {
      await updateTask(params.id, data);
    } else {
      const r = await createTask(data)
      toast.success('Task created successfully');
    }
    navigate('/task/');
  })

useEffect(() => {
async function loadTask() {
  if (params.id) {
    const res = await getTask(params.id);
    setValue("title", res.data.title);
    setValue("description", res.data.description);

    };
  }
  loadTask();
}, []);

  return (
   <div
   className='max-w-md mx-auto p-10 bg-zinc-800 rounded-md'>
    <form onSubmit={onSumbit}>
      <input type="text" placeholder='tilte'
      {...register("title", {required: true})}
      className='bg-zinc-700 p-3 rounded-lg block w-full mb-3' />
      {errors.title && <span>This field is required</span>}
      <textarea rows="3" placeholder='description'
      {...register("description", {required: true})}
      className='bg-zinc-700 p-3 rounded-lg block w-full mb-3'
      ></textarea>
      <button
      className='bg-indigo-500 p-3 rounded-lg block w-full mb-3'
      >Save</button>
    </form>
   {
    params.id && <button
    className='bg-red-500 p-3 rounded-lg block w-full'
    onClick={async()=> {
      const accepted = window.confirm('Are you sure you want to delete this task?');
      if (accepted) {
        await deleteTask(params.id);
        navigate('/task/');
      }
    }}>Delete</button> 
   }
   </div>
   
  );
}