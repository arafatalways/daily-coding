import { useLogoutQuery } from "@/redux/modules/auth/auth.api";
import { useNavigate } from "react-router";


export const LogOut = () => {
  const { data } = useLogoutQuery(undefined)
  const navigate = useNavigate()

  if(data){
    navigate("/log-in")
  }

  return (
    <></>
  )
};
