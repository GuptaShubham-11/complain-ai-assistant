import { ComplaintForm } from './components/complain-form'
import ComplaintTable from './components/complaint-table'

function App() {
  return (
    <main className='flex flex-col items-center justify-center px-8'>
      <ComplaintForm />
      <ComplaintTable />
    </main>
  )
}

export default App
