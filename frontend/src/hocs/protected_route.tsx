import { Navigate, Outlet } from 'react-router'
import { useSelector } from 'react-redux'
import { selectAuthed } from '../components/store/auth_slice'

export function ProtectedRoute() {
  const authed = useSelector(selectAuthed)

  return authed ? <Outlet /> : <Navigate to="/posts" replace />
}
