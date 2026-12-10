const API_URL = 'http://localhost:4000/api/tasks';

// checks the response and returns data or throws an error
async function handleResponse(response) {
    const data = await response.json();

    if(!response.ok){
        throw new Error(data.error || 'Something went wrong');
    }
    return data;
}

//GET /api/tasks
export async function getTasks(){
    const response = await fetch(API_URL);
    return handleResponse(response);
}


// POST /api/tasks
export async function createTask(task){
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
    });
    return handleResponse(response);
}

// PUT /api/tasks/:id
export async function updateTask(id, task){
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
    });
    return handleResponse(response);
}

// DELETE /api/tasks/:id
export async function deleteTask(id){
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
    return handleResponse(response);
}

//PATCH /api/tasks/:id/toggle
export async function toggleTask(id){
    const response = await fetch(`${API_URL}/${id}/toggle`, {
        method: 'PATCH'
    });
    return handleResponse(response);
}