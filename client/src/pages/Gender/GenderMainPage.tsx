import { useEffect, useState } from "react"
import AddGenderForm from "./components/AddGenderForm"
import GenderList from "./components/GenderList"
import ToastMessage from "../../components/ToastMessage/ToastMessage"

const GenderMainPage = () => {
    const [toastMessage, setToastMessage] = useState('')
    const [toastMessageIsVisible, setToastMessageIsVisible] = useState(false)
    const [isSuccess, setIsSuccess] = useState(true)

    const handleShowToastMessage = (message: string, success: boolean = true) => {
        setToastMessage(message)
        setIsSuccess(success)
        setToastMessageIsVisible(true)
    }

    const handleCloseToastMessage = () => {
        setToastMessage('')
        setToastMessageIsVisible(false)
    }

    useEffect(() => {
        document.title = 'Gender Main Page'
    }, [])

    return (
        <>
            <ToastMessage
                message={toastMessage}
                isSuccess={isSuccess}
                isVisible={toastMessageIsVisible}
                onClose={handleCloseToastMessage}
            />

            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 md:col-span-1">
                    <AddGenderForm
                        onGenderAdded={(message, success = true) => {
                            handleShowToastMessage(message, success)
                        }}
                    />
                </div>

                <div className="col-span-2 md:col-span-1">
                    <GenderList />
                </div>
            </div>
        </>
    )
}

export default GenderMainPage