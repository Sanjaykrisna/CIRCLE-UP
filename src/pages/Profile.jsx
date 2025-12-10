import Loading from '../components/Loading';
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom';
import UserProfileInfo from '../components/UserProfileInfo';
import { dummyUserData, dummyPostsData } from '../assets/assets';
import PostCard from '../components/PostCard';
import moment from 'moment';


const Profile = () => {
  const {profileId} = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [activeTab, setActiveTab] = useState('posts');
  const [showEdit, setShowEdit] = useState(false);

  const fetchUser = async () => {
    setUser(dummyUserData)
    setPosts(dummyPostsData)
  }

  useEffect(()=>{
    fetchUser()
  },[])



  return user ? (
    <div className='relative h-full overflow-y-scroll bg-gray-50 p-6'>
      <div className='max-w-3xl mx-auto'>
        {/*Profile*/}
        <div className='bg-white rounded-2xl shadow overflow-hidden'>
          {/*Cover Photo*/}
          <div className='h-40 md:h-56 bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200'>
            {user.cover_photo && <img src={user.cover_photo} alt='' className='w-full h-full object-cover' />}
          </div>
          {/*User Info*/}
          <UserProfileInfo user={user} posts={posts} profileId={profileId} setShowEdit={setShowEdit} />
        </div>

        {/*Tabs*/}
        <div className='mt-6'>
          <div className='bg-white rounded-xl shadow p-1 flex max-w-md mx-auto'>
            {["posts","media","likes"].map((tab)=>(
              <button onClick={()=>setActiveTab(tab)} key={tab} className={`flex-1 px-4 py-2 text-sm font-medium 
                rounded-lg transition-colors cursor-pointer ${activeTab === tab ? "bg-indigo-600 text-white" : "text-gray-600 hover:text-gray-900"}`}>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
            ))}
          </div>

          {/*Posts*/}
          {activeTab === 'posts' && (
            <div className='mt-6 flex flex-col items-center gap-6'>
              {posts.map((post)=> <PostCard key={post._id} post={post}/>)}
              </div>
          )}

          {/*Media*/}
          {activeTab === 'media' && (
            <div className='flex flex-wrap mt-6 max-w-6xl'>
              {
                posts.filter((post)=>post.image_urls && post.image_urls.length > 0).map((post)=>(
                  <>
                  {post.image_urls.map((image, index)=>(
                    <Link target='_blank' to={image} key={index} 
                    className='relative group'>
                    <img src={image} key={index} className='w-64 aspect-video 
                    object-cover' alt='' />
                    <p className='absolute bottom-0 right-0 text-xs p-1 px-3 
                    backdrop-blur-1xl text-white opacity-0 group-hover:opacity-100 
                    transition duration-300'>Posted {moment(post.createdAt).fromNow()}</p>
                    </Link>
                  ))}
                  </>
                ))
              }
              </div>
          )}
        </div>
      </div>
      {/*Edit profile modal*/}
      {showEdit && (
        <div className='fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4'
          onClick={() => setShowEdit(false)}>
          <div className='bg-white rounded-xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto'
            onClick={(e) => e.stopPropagation()}>
            <div className='p-6'>
              <div className='flex items-center justify-between mb-6'>
                <h2 className='text-2xl font-bold text-gray-900'>Edit Profile</h2>
                <button 
                  onClick={() => setShowEdit(false)}
                  className='text-gray-400 hover:text-gray-600 text-2xl font-bold'
                >
                  ×
                </button>
              </div>
              <div className='space-y-4'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                  <div>
                    <label className='text-sm font-medium text-gray-700'>Full name</label>
                    <input 
                      type='text'
                      value={user.full_name} 
                      onChange={(e) => setUser({...user, full_name: e.target.value})}
                      className='w-full mt-1 p-2 border border-gray-300 rounded' 
                    />
                  </div>
                  <div>
                    <label className='text-sm font-medium text-gray-700'>Username</label>
                    <input 
                      type='text'
                      value={user.username} 
                      onChange={(e) => setUser({...user, username: e.target.value})}
                      className='w-full mt-1 p-2 border border-gray-300 rounded' 
                    />
                  </div>
                </div>
                
                <div>
                  <label className='text-sm font-medium text-gray-700'>Bio</label>
                  <textarea 
                    value={user.bio} 
                    onChange={(e) => setUser({...user, bio: e.target.value})}
                    rows={3}
                    className='w-full mt-1 p-2 border border-gray-300 rounded' 
                  />
                </div>
                
                <div>
                  <label className='text-sm font-medium text-gray-700'>Location</label>
                  <input 
                    type='text'
                    value={user.location || ''} 
                    onChange={(e) => setUser({...user, location: e.target.value})}
                    className='w-full mt-1 p-2 border border-gray-300 rounded' 
                  />
                </div>
                
                <div className='flex gap-3'>
                  <button 
                    onClick={() => setShowEdit(false)}
                    className='flex-1 py-2 px-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors'
                  >
                    Save
                  </button>
                  <button 
                    onClick={() => setShowEdit(false)}
                    className='flex-1 py-2 px-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors'
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  ) : (<Loading />)
}

export default Profile