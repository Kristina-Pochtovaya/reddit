import { Header } from './components/header/header'
import styles from './index.module.scss'
import { Posts } from './pages/posts/posts'
import { Navigate, Route, Routes } from 'react-router'
import { NotFound } from './pages/not_found/not_found'
import { Auth } from './pages/auth/auth'
import { User } from './pages/user/user'
import { AboutUser } from './pages/profile/about_user'
import { ProtectedRoute } from './hocs/protected_route'
import { Post } from './pages/post/post'

function App() {
  return (
    <div className={styles.app}>
      <Routes>
        <Route path="/" element={<Navigate to="/posts" replace />} />
        <Route
          path="/posts"
          element={
            <>
              <Header />
              <Posts />
            </>
          }
        />
        <Route path="/auth" element={<Auth />} />
        <Route element={<ProtectedRoute />}>
          <Route
            path="/create"
            element={
              <>
                <Header searchEnabled={false} />
                <Post mode={'create'} />
              </>
            }
          />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route
            path="/about/:id"
            element={
              <>
                <Header searchEnabled={false} />
                <AboutUser />
              </>
            }
          />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route
            path="/posts/:id"
            element={
              <>
                <Header searchEnabled={false} />
                <Post mode="edit" />
              </>
            }
          />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route
            path="/user/:id"
            element={
              <>
                <Header />
                <User />
              </>
            }
          />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App
