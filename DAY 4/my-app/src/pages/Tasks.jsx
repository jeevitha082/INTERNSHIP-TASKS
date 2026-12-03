import { useEffect, useState } from 'react'
import { CheckCircle2, Circle, ListTodo, RotateCw } from 'lucide-react'

function Tasks() {
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchTasks() {
      setIsLoading(true)
      setError('')

      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/todos',
          { signal: controller.signal },
        )
        if (!response.ok) {
          throw new Error(`Could not load tasks (HTTP ${response.status}).`)
        }

        const data = await response.json()
        if (!Array.isArray(data)) {
          throw new Error('The task service returned an unexpected response.')
        }

        setTasks(data)
      } catch (fetchError) {
        if (fetchError.name !== 'AbortError') {
          setError(fetchError.message || 'Could not load tasks. Please try again.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    fetchTasks()
    return () => controller.abort()
  }, [retryCount])

  const completedCount = tasks.filter((task) => task.completed).length
  const pendingCount = tasks.length - completedCount

  return (
    <section className="tasks-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">KEEP YOUR MOMENTUM</p>
          <h1>Tasks</h1>
          <p className="page-description">A simple view of everything on your list.</p>
        </div>
        <div className="task-count-badge">
          <ListTodo size={17} />
          {tasks.length} tasks
        </div>
      </div>

      <div className="task-summary">
        <div className="summary-item">
          <span className="summary-icon done"><CheckCircle2 size={18} /></span>
          <span><strong>{isLoading ? '—' : completedCount}</strong> completed</span>
        </div>
        <div className="summary-separator" />
        <div className="summary-item">
          <span className="summary-icon pending"><Circle size={18} /></span>
          <span><strong>{isLoading ? '—' : pendingCount}</strong> pending</span>
        </div>
      </div>

      <div className="table-card">
        <div className="table-heading">
          <div>
            <h2>All tasks</h2>
            <p>Your tasks from the workspace list</p>
          </div>
        </div>

        {isLoading ? (
          <div className="table-message" role="status">
            <span className="loading-spinner" />
            Loading your tasks…
          </div>
        ) : error ? (
          <div className="table-message error-message" role="alert">
            <p>{error}</p>
            <button className="retry-button" type="button" onClick={() => setRetryCount((count) => count + 1)}>
              <RotateCw size={15} /> Try again
            </button>
          </div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">TASK TITLE</th>
                  <th scope="col">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td className="task-id">#{String(task.id).padStart(3, '0')}</td>
                    <td className="task-title">{task.title}</td>
                    <td>
                      <span className={`task-status ${task.completed ? 'completed' : 'pending'}`}>
                        {task.completed ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                        {task.completed ? 'Completed' : 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

export default Tasks
