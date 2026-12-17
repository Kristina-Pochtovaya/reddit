import { createSlice } from '@reduxjs/toolkit'
import type { Post } from '../../types/post'
import type { RootState } from './store'
import { posts } from '../../mock/mocked_post'
import { getPost, getPosts } from './thunks/posts'

type PostsState = {
  data: Post[]
  loading: boolean
  currentPost: Post | null
  error: string | null
}

const initialState: PostsState = {
  data: posts,
  currentPost: null,
  loading: false,
  error: null,
}

export const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    add: (state, action) => {
      state.data.push(action.payload)
    },
    remove: (state, action) => {
      state.data = state.data.filter((post) => post.id !== action.payload)
    },
    edit: (state, action) => {
      const post = state.data.find((post) => post.id === action.payload.id)

      if (!post) {
        return
      }

      const { title, data } = action.payload.inputValues

      if (title) {
        post.title = title
      }

      if (data) {
        post.content.data = data
      }

      if (state.currentPost?.id === post.id) {
        state.currentPost = post
      }
    },
  },
  extraReducers(builder) {
    builder.addCase(getPosts.pending, (state) => {
      state.error = null
      state.loading = true
    })
    builder.addCase(getPosts.fulfilled, (state, action) => {
      state.data = action.payload
      state.error = null
      state.loading = false
    })
    builder.addCase(getPosts.rejected, (state) => {
      state.error = 'Failed to load posts'
      state.loading = false
    })
    builder.addCase(getPost.pending, (state) => {
      state.error = null
      state.loading = true
    })
    builder.addCase(getPost.fulfilled, (state, action) => {
      state.currentPost = action.payload
      state.error = null
      state.loading = false
    })
    builder.addCase(getPost.rejected, (state) => {
      state.error = 'Failed to load post'
      state.loading = false
    })
  },
})

export const { add, remove, edit } = postsSlice.actions
export const selectPosts = (state: RootState) => state.post.data
export const selectPost = (state: RootState) => state.post.currentPost
export const selectPostsLoading = (state: RootState) => state.post.loading
export const selectPostsError = (state: RootState) => state.post.error
export default postsSlice.reducer
