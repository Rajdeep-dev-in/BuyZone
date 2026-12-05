import { useState } from "react";
import BaseInput from "../components/sahred/BaseInput";
import Field from "../components/sahred/Field";
import BaseButton from "../components/sahred/BaseButton";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useUserStore } from "../store/useUserStore";
import { nanoid } from "nanoid";
import { emailValidate, passwordValidate } from "../utils/validate";

function Register() {
  const { addUser } = useUserStore();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isShow, setIsShow] = useState(false);

  const navigate = useNavigate();

  function togglePassword() {
    setIsShow(!isShow);
  }

  function handelSubmit(e) {
    e.preventDefault();

    if (!emailValidate(email)) {
      alert("enter a valid email address");
    } else if (!passwordValidate(password)) {
      alert("Password Must be 6 Letters!");
    } else {
      const data = {
        id: nanoid(),
        full_Name: fullName,
        Email: email,
        Password: password,
        address: "",
        city: "",
        pinCode: null,
        payment_Mode: "",
      };
      addUser(data);
      setFullName("");
      setEmail("");
      setPassword("");
      navigate("/cart");
    }
  }
  return (
    <>
      <section className="container-page py-8">
        <h1 className="mb-6 text-3xl font-bold text-center">Register Page</h1>
        <div className="rounded-lg border border-line bg-surface p-5 sm:grid-cols-2 lg:max-w-[600px] max-w-full mx-auto">
          <form onSubmit={handelSubmit} className="w-full">
            <div className="sm:col-span-2">
              <Field label="Full Name">
                <BaseInput
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="input"
                  placeholder="e.g John Dow"
                />
              </Field>
            </div>
            <div className="sm:col-span-2 mt-3">
              <Field label="Email">
                <BaseInput
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  placeholder="e.g John@gmail.com"
                />
              </Field>
            </div>
            <div className="sm:col-span-2 mt-3">
              <Field label="Full Name">
                <BaseInput
                  type={isShow ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input relative"
                  placeholder="e.g *******"
                />
                <span
                  onClick={togglePassword}
                  className="absolute right-3 bottom-[14px] z-10"
                >
                  {isShow ? (
                    <Eye size={16} className="cursor-pointer" />
                  ) : (
                    <EyeOff size={16} className="cursor-pointer" />
                  )}
                </span>
              </Field>
            </div>
            <div className="flex gap-2 mt-8">
              <BaseButton type="submit" className="flex-1">
                Sign Up
              </BaseButton>
              <BaseButton className="btn-outline flex-1">Cancel</BaseButton>
            </div>
            <p className="mt-4 text-center text-sm text-muted">
              Already have an a account{" "}
              <Link className="font-semibold hover:text-black" to="/login">
                Login
              </Link>
            </p>
          </form>
        </div>
      </section>
    </>
  );
}

export default Register;
