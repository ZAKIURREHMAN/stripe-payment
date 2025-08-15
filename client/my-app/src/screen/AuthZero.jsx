import React from 'react'
import { useAuth0 } from "@auth0/auth0-react";

function AuthZero() {

    const {user,loginWithRedirect,isAuthenticated,isLoading,logout  } = useAuth0()
    console.log(isAuthenticated)

    if(isLoading){
        return(
            <div> is Loading--- </div>
        )
    }


  return (
    <div>
      
      {
        isAuthenticated?<p> Well come to the home page  <br /> <button onClick={()=>logout()} >LogOut</button>  </p>:<button onClick={()=>loginWithRedirect()} >Click for login </button>
      }
    </div>
  )
}

export default AuthZero
