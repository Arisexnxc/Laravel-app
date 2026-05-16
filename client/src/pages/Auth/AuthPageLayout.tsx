import type { FC, ReactNode } from "react";
import CompanyLogo from '../../assets/img/CompanyLogo.png'

interface AuthPageLayoutProps {
    children: ReactNode
    title?: string
    contentMaxWidthClass?: string
}

const AuthPageLayout: FC<AuthPageLayoutProps> = ({
    children,
    title = "Sign in to your account",
    contentMaxWidthClass = "max-w-md",
}) => {
    return (
        <>
            <div className="min-h-screen flex flex-row">
                <div className="flex flex-col justify-center items-center w-full lg:w-1/2 bg-white overflow-y-auto">
                    <div className={`w-full ${contentMaxWidthClass} p-8 bg-white rounded-b-lg shadow-lg my-8`}>
                        <div className="flex flex-col items-center mb-6">
                            <img className="h-16 mb-2" src={CompanyLogo} alt="CompanyLogo" />
                            <h2 className="text-2xl font-bold text-gray-800">
                                {title}
                            </h2>
                        </div>
                        {children}
                    </div>
                </div>
                <div className="hidden lg:flex w-1/2 h-screen items-center justify-center bg-white">
                    <img
                        className="object-contain w-full h-full"
                        src={CompanyLogo}
                        alt="CompanyLogo" />
                </div>

            </div>
        </>
    )
}

export default AuthPageLayout