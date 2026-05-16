import { Navigate } from "react-router-dom"
import ToastMessage from "../../components/ToastMessage/ToastMessage"
import Spinner from "../../components/Spinner/Spinner"
import { useToastMessage } from "../../hooks/useToastMessage"
import { useAuth } from "../../contexts/AuthContext"
import AuthPageLayout from "./AuthPageLayout"
import RegisterForm from "./components/RegisterForm"

const RegisterPage = () => {
    const { message, isFailed, isVisible, showToastMessage, closeToastMessage } =
        useToastMessage("", false, false)
    const { user, loading } = useAuth()

    if (loading) {
        return (
            <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
                <Spinner size="lg" />
            </div>
        )
    }

    if (user) {
        return <Navigate to="/genders" replace />
    }

    return (
        <>
            <AuthPageLayout title="Create your account" contentMaxWidthClass="max-w-2xl">
                <ToastMessage
                    message={message}
                    type={isFailed ? "error" : "success"}
                    isVisible={isVisible}
                    onClose={closeToastMessage}
                />
                <RegisterForm message={showToastMessage} />
            </AuthPageLayout>
        </>
    )
}

export default RegisterPage
