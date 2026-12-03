import { useContext } from "react"
import UserContext from "./UserContext"

function Profile() {
    const username = useContext(UserContext)

    return (
            <h1>HELLO!,{username}</h1>
    )
}
export default Profile;