import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuthStore } from "../stores/authStore.js";
import ErrorAlert from "./ErrorAlert.jsx";

export default function LoginForm() {
  const login = useAuthStore((state) => state.login);
  const loading = useAuthStore((state) => state.loading);
  const error = useAuthStore((state) => state.error);
  const navigate = useNavigate();
  const { state } = useLocation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (credentials) => {
    const status = await login(credentials);
    console.log("status", status);
    if (status === true) {
      //navigate to /articles
      navigate("/articles");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="card w-full max-w-sm space-y-4"
      >
        <h1 className="text-2xl font-semibold text-brand">Sign in</h1>
        {state?.registered && (
          <p className="text-sm text-gray-700">
            Account created. Please sign in.
          </p>
        )}
        <div>
          <input
            type="email"
            placeholder="Email"
            aria-label="Email"
            className="input"
            {...register("email", { required: "Email is required" })}
          />
          <ErrorAlert message={errors.email?.message} />
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            aria-label="Password"
            className="input"
            {...register("password", { required: "Password is required" })}
          />
          <ErrorAlert message={errors.password?.message} />
        </div>

        {/* Server or network error */}
        <ErrorAlert message={error} />

        <button type="submit" className="btn w-full">
          {loading ? "Signing in...." : "Login"}
        </button>
        <p className="text-center text-sm">
          New user?{" "}
          <Link to="/register" className="text-brand underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
