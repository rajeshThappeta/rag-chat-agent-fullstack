import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import ErrorAlert from "./ErrorAlert.jsx";
import { useState } from "react";

export default function RegisterForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // UI only: go back to login after a valid submit
  const onSubmit = async (userObj) => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5001/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userObj),
      });

      const data = await res.json();

      if (!res.ok) {
        //handle error
        setError(data.message);
        return;
      }

      //navigate to login form
      navigate("/login");
    } catch (err) {
      setError("Cant reach server, plz try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="card w-full max-w-sm space-y-4"
      >
        <h1 className="text-2xl font-semibold text-brand">Create account</h1>
        <div>
          <input
            placeholder="Name"
            aria-label="Name"
            className="input"
            {...register("name", { required: "Name is required" })}
          />
          <ErrorAlert message={errors.name?.message} />
        </div>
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
            placeholder="Password (min 6)"
            aria-label="Password"
            className="input"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Use at least 6 characters" },
            })}
          />
          <ErrorAlert message={errors.password?.message} />
        </div>
        <ErrorAlert message={error} />
        <button type="submit" className="btn w-full">
          { loading ? "Registering..." : "Register" }
        </button>
        <p className="text-center text-sm">
          Have an account?{" "}
          <Link to="/login" className="text-brand underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
