import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { Textarea } from '../components/utils/Input';
import Loader from '../components/utils/Loader';
import useFetch from '../hooks/useFetch';
import MainLayout from '../layouts/MainLayout';
import validateManyFields from '../validations';

const Task = () => {
  const authState = useSelector(state => state.authReducer);
  const navigate = useNavigate();
  const [fetchData, { loading }] = useFetch();
  const { taskId } = useParams();

  const mode = taskId === undefined ? "add" : "update";
  const [task, setTask] = useState(null);
  const [formData, setFormData] = useState({ description: "" });
  const [formErrors, setFormErrors] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    document.title = mode === "add" ? "Add Task" : "Update Task";
  }, [mode]);

  useEffect(() => {
    if (mode === "update") {
      const config = { url: `/tasks/${taskId}`, method: "get", headers: { Authorization: authState.token } };
      fetchData(config, { showSuccessToast: false }).then((data) => {
        setTask(data.task);
        setFormData({ description: data.task.description });
        setIsCompleted(data.task.completed);
      });
    }
  }, [mode, authState, taskId, fetchData]);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errors = validateManyFields("task", formData);
    setFormErrors({});

    if (errors.length > 0) {
      setFormErrors(errors.reduce((total, ob) => ({ ...total, [ob.field]: ob.err }), {}));
      return;
    }

    const config = {
      url: mode === "add" ? "/tasks" : `/tasks/${taskId}`,
      method: mode === "add" ? "post" : "put",
      data: formData,
      headers: { Authorization: authState.token }
    };
    fetchData(config).then(() => {
      navigate("/");
    });
  };

  const markAsComplete = () => {
    if (mode === "update") {
      const config = { url: `/tasks/${taskId}/complete`, method: "put", headers: { Authorization: authState.token } };
      fetchData(config).then(() => {
        setIsCompleted(true);
      });
    }
  };

  const fieldError = (field) => (
    <p className={`mt-1 text-red-500 text-sm ${formErrors[field] ? "block" : "hidden"}`}>
      <i className='mr-2 fa-solid fa-circle-exclamation'></i>
      {formErrors[field]}
    </p>
  );

  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
        <div className="bg-white shadow-lg rounded-lg p-8 max-w-lg w-full">
          {loading ? (
            <Loader />
          ) : (
            <>
              <h2 className='text-2xl font-bold text-center text-blue-600 mb-4'>{mode === "add" ? "Add New Task" : "Edit Task"}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="description" className="block font-medium text-gray-700">Description</label>
                  <Textarea
                    type="description"
                    name="description"
                    id="description"
                    value={formData.description}
                    placeholder="Write here..."
                    onChange={handleChange}
                    className="mt-1 w-full border rounded-md p-2"
                  />
                  {fieldError("description")}
                </div>
                <div className="flex justify-between items-center">
                  <button type="submit" className='bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700'>
                    {mode === "add" ? "Add Task" : "Update Task"}
                  </button>
                  <button type="button" className='bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600' onClick={() => navigate("/")}>Cancel</button>
                  {mode === "update" && (
                    <button 
                      type="button" 
                      className={`px-4 py-2 rounded-md ${isCompleted ? 'bg-green-500 text-white' : 'bg-gray-600 text-white hover:bg-gray-700'}`} 
                      onClick={markAsComplete}
                    >
                      {isCompleted ? <i className="fa-solid fa-check"></i> : "Mark as Complete"}
                    </button>
                  )}
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default Task;
