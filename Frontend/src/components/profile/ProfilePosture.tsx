import React from "react"

import ProfileDropdown from "@/components/profile/ProfileDropdown"
import ProfilePostureItem from "@/components/profile/ProfilePostureItem"

const ProfilePosture = () => {
  const [image, setImage] = React.useState<string>("Forward head posture (FHP)")
  const [images] = React.useState<string[]>(["Forward head posture (FHP)", "Rounded shoulders", "Hunched back"])

  return (
    <>
      <ProfileDropdown handler={setImage} options={images} value={image} />
      <div className="grid w-full grid-cols-1 gap-20 sm:grid-cols-2 md:grid-cols-3">
        <ProfilePostureItem index={1} />
        <ProfilePostureItem index={2} />
        <ProfilePostureItem index={3} />
      </div>
    </>
  )
}

export default ProfilePosture
