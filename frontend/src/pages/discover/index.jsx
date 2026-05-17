import React , {useEffect} from 'react'
import DashboardLayout from '@/layout/DashboardLayout'
import UserLayout from '@/layout/UserLayout'
import { useDispatch } from 'react-redux'
import { getAllUsers } from '@/config/redux/action/authAction'




export default function DiscoverPage() {

  const authState = useSelector((state) => state.auth)
  const dispatch = useDispatch();

  useEffect(()=> {
    if(authState.all_profiles_fetched) {
      dispatch(getAllUsers());
    }
  },[])
  return (
         <UserLayout>
      <DashboardLayout>
        <div>
          <h1>DiscoverPage</h1>
        </div>
      </DashboardLayout>
    </UserLayout>
  )
}
