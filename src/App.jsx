import './App.css'
import { ProfileCard } from './components/ProfileCard/ProfileCard';

function App() {

  return (
    <section className='cards'>
      <ProfileCard imageUrl="https://ca.slack-edge.com/T093FMF29K5-U09NRRAAJ2Z-b0012448485a-512" name="Mike Taslakjian" title="JS Hero" />
      <ProfileCard imageUrl="https://ca.slack-edge.com/T093FMF29K5-U09QEL23P1Q-e79936a62791-512" name="Lilit Barseghyan" title="Python Hero" />
      <ProfileCard imageUrl="https://ca.slack-edge.com/T093FMF29K5-U09QD2E5SLW-467e89e4abf8-512" name="Diana Mikayelyan" title="Java Hero" />
    </section>
  )
}

export default App
