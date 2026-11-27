import { Link } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock'

export default function NotFound() {
  return (
    <div className="container page notfound">
      <h1>404</h1>
      <CodeBlock lines={[{ cmd: 'cd /this/page', note: 'bash: cd: /this/page: No such file or directory' }]} />
      <Link to="/" className="btn btn-primary">cd ~</Link>
    </div>
  )
}
