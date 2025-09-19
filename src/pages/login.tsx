import { useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

    function login() {


        const btn = document.getElementById('btn') as HTMLButtonElement;
        btn.disabled = true;
        try {
            

            const username = document.getElementById('username') as HTMLInputElement;
            const password = document.getElementById('password') as HTMLInputElement;

            localStorage.setItem("token", "fake-token")
            console.log(username.value);
            
            if (!username.value || !password.value) {
                alert('Username and password is required')
            } else {
                navigate('/dashboard')
            }
        } catch (e) {
        } finally {
            btn.disabled = false;
        }

    }
    return (
        <div className="space-x-4 flex items-center justify-center">
            <input className="shadow shadow-md p-2 rounded border border-stone-200" type="text" id="username" placeholder="username" />
            <input className="shadow shadow-md p-2 rounded border border-stone-200" type="password" id="password" placeholder="*********" />
            <button onClick={login}
                id="btn"
                className="bg-cyan-400 hover:bg-cyan-600 shadow shadow-lg p-2 rounded cursor-pointer">
                Login
            </button>
        </div>
    )
}