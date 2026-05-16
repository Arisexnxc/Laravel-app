import { useEffect, useState, type FC } from "react"
import { getProfilePictureUrl } from "../utils/getProfilePictureUrl"

interface UserProfileAvatarProps {
    profilePicture?: string | null
    firstName: string
    lastName: string
    fullName: string
}

const UserProfileAvatar: FC<UserProfileAvatarProps> = ({
    profilePicture,
    firstName,
    lastName,
    fullName,
}) => {
    const [imageError, setImageError] = useState(false)
    const profilePictureUrl = getProfilePictureUrl(profilePicture)

    useEffect(() => {
        setImageError(false)
    }, [profilePicture])

    if (!profilePictureUrl || imageError) {
        return (
            <div className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-gray-300 text-center text-sm">
                <span className="font-medium text-gray-600">
                    {`${lastName.charAt(0)}${firstName.charAt(0)}`}
                </span>
            </div>
        )
    }

    return (
        <img
            src={profilePictureUrl}
            alt={fullName}
            className="h-10 w-10 rounded-full object-cover"
            onError={() => setImageError(true)}
        />
    )
}

export default UserProfileAvatar
