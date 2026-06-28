import { Outlet } from 'react-router-dom'
import { FloatingChat } from '../ui/FloatingChat'
import { useAuthContext } from '../../context/AuthContext'

const StudentTemplate = () => {
    const { user } = useAuthContext()
    return (
        <>
            <Outlet />
            {user &&
                <FloatingChat />
            }
        </>
    )
}

export default StudentTemplate