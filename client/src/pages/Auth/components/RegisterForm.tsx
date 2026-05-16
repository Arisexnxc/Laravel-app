import { useCallback, useEffect, useState, type FC, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import SubmitButton from "../../../components/Button/SubmitButton"
import FloatingLabelInput from "../../../components/input/FloatingLabelInput"
import FloatingLabelSelect from "../../../components/Select/FloatingLabelSelect"
import type { RegisterFieldErrors } from "../../../interfaces/AuthInterface"
import type { GenderColumns } from "../../../interfaces/GenderInterface"
import { useAuth } from "../../../contexts/AuthContext"
import AuthService from "../../../services/AuthService"

interface RegisterFormProps {
    message: (message: string, isFailed: boolean) => void
}

const RegisterForm: FC<RegisterFormProps> = ({ message }) => {
    const [isLoading, setIsLoading] = useState(false)
    const [loadingGenders, setLoadingGenders] = useState(false)
    const [genders, setGenders] = useState<GenderColumns[]>([])

    const [firstName, setFirstName] = useState("")
    const [middleName, setMiddleName] = useState("")
    const [lastName, setLastName] = useState("")
    const [suffixName, setSuffixName] = useState("")
    const [gender, setGender] = useState("")
    const [birthDate, setBirthDate] = useState("")
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [passwordConfirmation, setPasswordConfirmation] = useState("")
    const [errors, setErrors] = useState<RegisterFieldErrors>({})
    const [gendersLoadFailed, setGendersLoadFailed] = useState(false)

    const { register } = useAuth()
    const navigate = useNavigate()

    const loadRegisterGendersList = useCallback(async () => {
        setLoadingGenders(true)
        setGendersLoadFailed(false)
        try {
            const res = await AuthService.loadRegisterGenders()
            if (res.status === 200) {
                setGenders(res.data.genders ?? [])
                if (res.data.load_failed) {
                    setGendersLoadFailed(true)
                    message(
                        res.data.message ??
                            "Could not load genders. Check MySQL, migrate, and seed the database.",
                        true
                    )
                } else if ((res.data.genders?.length ?? 0) === 0) {
                    setGendersLoadFailed(true)
                    message(
                        "No genders found. In the server folder run: php artisan db:seed",
                        true
                    )
                }
            }
        } catch (error: unknown) {
            console.error("Failed to load genders for registration:", error)
            setGendersLoadFailed(true)
            const err = error as {
                code?: string
                message?: string
                response?: { status?: number }
            }
            let detail =
                "Could not load gender options. Check the steps below, then use Retry."
            if (
                !err.response &&
                (err.code === "ERR_NETWORK" ||
                    err.message === "Network Error" ||
                    err.code === "ECONNABORTED")
            ) {
                detail =
                    "Cannot reach the API. Start MySQL in XAMPP, then in the server folder run: php artisan serve"
            } else if ((err.response?.status ?? 0) >= 500) {
                detail =
                    "Server error loading genders. In XAMPP start MySQL, create the database from .env if needed, run php artisan migrate, then Retry."
            }
            message(detail, true)
        } finally {
            setLoadingGenders(false)
        }
    }, [message])

    useEffect(() => {
        loadRegisterGendersList()
    }, [loadRegisterGendersList])

    const handleRegister = async (e: FormEvent) => {
        e.preventDefault()

        try {
            setIsLoading(true)
            setErrors({})

            await register({
                first_name: firstName,
                middle_name: middleName,
                last_name: lastName,
                suffix_name: suffixName,
                gender,
                birth_date: birthDate,
                username,
                password,
                password_confirmation: passwordConfirmation,
            })

            navigate("/genders")
        } catch (error: any) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors ?? {})
            } else {
                console.error("Registration failed:", error)
                message("Registration failed. Please try again.", true)
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            <form onSubmit={handleRegister}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                        <div className="mb-4">
                            <FloatingLabelInput
                                label="First Name"
                                type="text"
                                name="first_name"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                required
                                autoFocus
                                errors={errors.first_name}
                            />
                        </div>
                        <div className="mb-4">
                            <FloatingLabelInput
                                label="Middle Name"
                                type="text"
                                name="middle_name"
                                value={middleName}
                                onChange={(e) => setMiddleName(e.target.value)}
                                errors={errors.middle_name}
                            />
                        </div>
                        <div className="mb-4">
                            <FloatingLabelInput
                                label="Last Name"
                                type="text"
                                name="last_name"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                required
                                errors={errors.last_name}
                            />
                        </div>
                        <div className="mb-4">
                            <FloatingLabelInput
                                label="Suffix Name"
                                type="text"
                                name="suffix_name"
                                value={suffixName}
                                onChange={(e) => setSuffixName(e.target.value)}
                                errors={errors.suffix_name}
                            />
                        </div>
                        <div className="mb-4">
                            <FloatingLabelSelect
                                label="Gender"
                                name="gender"
                                value={gender}
                                onChange={(e) => setGender(e.target.value)}
                                required
                                errors={errors.gender}
                            >
                                {loadingGenders ? (
                                    <option value="">Loading...</option>
                                ) : (
                                    <>
                                        <option value="">Select Gender</option>
                                        {genders.map((g, index) => (
                                            <option value={g.gender_id} key={index}>
                                                {g.gender}
                                            </option>
                                        ))}
                                    </>
                                )}
                            </FloatingLabelSelect>
                            {gendersLoadFailed && (
                                <div className="mt-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
                                    <p className="mb-2">
                                        This list comes from the Laravel API and needs{" "}
                                        <strong>MySQL running</strong> in XAMPP (and{" "}
                                        <code className="rounded bg-amber-100 px-1">php artisan serve</code>{" "}
                                        in the <code className="rounded bg-amber-100 px-1">server</code> folder).
                                        Use the project path{" "}
                                        <code className="rounded bg-amber-100 px-1">Dollete-Tacluyan</code> so
                                        dependencies match.
                                    </p>
                                    <button
                                        type="button"
                                        className="font-medium text-amber-950 underline hover:no-underline"
                                        onClick={() => loadRegisterGendersList()}
                                    >
                                        Retry loading genders
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                    <div>
                        <div className="mb-4">
                            <FloatingLabelInput
                                label="Birth Date"
                                type="date"
                                name="birth_date"
                                value={birthDate}
                                onChange={(e) => setBirthDate(e.target.value)}
                                required
                                errors={errors.birth_date}
                            />
                        </div>
                        <div className="mb-4">
                            <FloatingLabelInput
                                label="Username"
                                type="text"
                                name="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                errors={errors.username}
                            />
                        </div>
                        <div className="mb-4">
                            <FloatingLabelInput
                                label="Password"
                                type="password"
                                name="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                errors={errors.password}
                            />
                        </div>
                        <div className="mb-4">
                            <FloatingLabelInput
                                label="Password Confirmation"
                                type="password"
                                name="password_confirmation"
                                value={passwordConfirmation}
                                onChange={(e) => setPasswordConfirmation(e.target.value)}
                                required
                                errors={errors.password_confirmation}
                            />
                        </div>
                    </div>
                </div>

                <SubmitButton
                    className="w-full"
                    label="Create account"
                    loading={isLoading}
                    loadingLabel="Creating account..."
                />

                <p className="mt-4 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link to="/" className="font-medium text-blue-600 hover:underline">
                        Sign in
                    </Link>
                </p>
            </form>
        </>
    )
}

export default RegisterForm
