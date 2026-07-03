import React from "react"
import { FaApple, FaFacebook, FaGoogle } from "react-icons/fa"

import SocialButton from "@/components/register/SocialButton"

const SocialButtons = () => {
  return (
    <div className="grid w-full grid-cols-1 gap-16">
      <SocialButton icon={<FaGoogle className="text-18 text-blue" />} title={"Continue with Google"} />
      <SocialButton icon={<FaFacebook className="text-22 text-blue" />} title={"Continue with Facebook"} />
      <SocialButton icon={<FaApple className="text-22 text-blue" />} title={"Continue with Apple"} />
    </div>
  )
}

export default SocialButtons
