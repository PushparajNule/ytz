import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, createRoutesFromElements, Navigate, Route} from 'react-router'
import { RouterProvider } from 'react-router/dom'
import {Account, Appearance, Channel, CreatePlaylist, CreatePost, EditPost, Home, LikedPosts, Login, Logout, MyPosts, PlaylistPosts, Playlists, Post, PrivacyPolicy, SearchResults, Settings, Signup, Subscriptions, UpdateAccount, UpdateAccountDetails, UpdateAvatar, UpdateCoverImage, UpdateEmail, UpdatePassword, WatchHistory, WatchLater} from './pages'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './features/AuthContext.jsx'
import Protected from './features/Protected.jsx'
import ToastProvider from './components/Toast.jsx'

const route = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App/>} >
      <Route index element={<Navigate to={`/home`}/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/privacy-policy' element={<PrivacyPolicy/>}/>

      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>

      <Route path='/search' element={<SearchResults/>}/>

      <Route path='/:username/channel' element={<Channel/>}>
        <Route index element={<Navigate to={"playlists"} />}/>
        <Route path='playlists' element={<Playlists/>}/>
        <Route path='my-posts' element={<MyPosts/>}/>
        <Route path='liked-posts' element={<LikedPosts/>}/>
      </Route>

      <Route path='/playlist/:playlistId' element={<PlaylistPosts/>}/>

      <Route element={<Protected/>}>
        <Route path='/post/:postId' element={<Post/>} />
        <Route path='subscriptions' element={<Subscriptions/>}/>

        <Route>
          <Route path='/:username/account' element={<Account/>}/>
          <Route path='/:username/account/history' element={<WatchHistory/>}/>
          <Route path='/:username/account/playlists' element={<Playlists/>}/>
          <Route path='/:username/account/watchLater' element={<WatchLater/>}/>
          <Route path='/:username/account/likedPosts' element={<LikedPosts/>}/>
        </Route>
        <Route path='/playlists' element={<Playlists/>}/>

        <Route path='settings' element={<Settings/>}>
          <Route index element={<Navigate to={"update-account"} />}/>
          <Route path='update-account' element={<UpdateAccount/>}>
            <Route index element={<Navigate to={"update-account-details"}/>}/>
            <Route path='update-account-details' element={<UpdateAccountDetails/>}/>
            <Route path='update-email' element={<UpdateEmail/>}/>
            <Route path='update-password' element={<UpdatePassword/>}/>
            <Route path='update-avatar' element={<UpdateAvatar/>}/>
            <Route path='update-coverImage' element={<UpdateCoverImage/>}/>
            <Route path='logout' element={<Logout/>}/>
          </Route>
          <Route path='appearance' element={<Appearance/>}/>
        </Route>
        
        <Route path='createPost' element={<CreatePost/>}/>
        <Route path='editPost/:id' element={<EditPost/>}/>
        <Route path='createPlaylist' element={<CreatePlaylist/>}/>
      </Route>
    </Route>
  )
)

const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <ToastProvider>
        <RouterProvider router={route} />
      </ToastProvider>
    </AuthProvider>
  </QueryClientProvider>,
)
