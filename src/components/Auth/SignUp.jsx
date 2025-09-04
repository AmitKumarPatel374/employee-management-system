import { useForm } from "react-hook-form"
import { toast } from "react-toastify";

const SignUp = () => {
  const { handleSubmit, register, reset, formState: { errors } } = useForm();
  const LoginHandler = () => {
    toast.success("New user registered SuccesFully");
    console.log("hello");
    reset();
  }
  return (
    <div className='flex h-screen w-screen flex-col items-center justify-center'>
      <h1 className='text-gray-400 text-5xl mb-5 '>SignUp Form</h1>
      <div className=' p-20 border-2 border-emerald-600 rounded-xl border-2 border-emerald-600'>
        <form onSubmit={handleSubmit(LoginHandler)} className='flex flex-col justify-center items-center gap-2'>
          <input
            {...register("Username",
              { required: "UserName is required" }
            )}
            className='border-2 border-emerald-600 py-3 px-5 rounded-full text-xl text-white outline-none bg-transparent placeholder:text-gray-400'
            type="text"
            name="Username"
            placeholder='Enter your Name'
            autoComplete="username"
          />
          <p className="text-red-500 mr-30 mt-[-10px]">{errors?.Username?.message}</p>

          <input
            {...register("Email",
              { required: "Email is required" }
            )}
            className='border-2 border-emerald-600 py-3 px-5 rounded-full text-xl text-white outline-none bg-transparent placeholder:text-gray-400'
            type="email"
            name="Email"
            placeholder='Enter your email'
            autoComplete="email"
          />
          <p className="text-red-500 mr-30 mt-[-10px]">{errors?.Email?.message}</p>

          <input
            {...register("password", {
              required: "Password is required", minLength: {
                value: 4,
                message: "minimum 4 digit password required"
              }
            })}
            className='border-2 border-emerald-600 py-3 px-5 rounded-full text-xl text-white outline-none bg-transparent placeholder:text-gray-400'
            type="password"
            name="password"
            placeholder='Enter password'
            autoComplete="current-password"
          />
          <p className="text-red-500 mr-25 mt-[-10px]">{errors?.password?.message}</p>

          <button className='border-none py-3 px-5 rounded-full text-xl text-white outline-none bg-emerald-600 placeholder:text-white w-full mt-5 cursor-pointer'>Login</button>

          <h1 className="text-white pt-5">Already have Account? <span className="cursor-pointer text-blue-400">Login</span> </h1>
        </form>
      </div>
    </div>
  )
}

export default SignUp
