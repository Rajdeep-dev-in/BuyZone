import BaseButton from "../sahred/BaseButton";
import { useState } from "react";
import { Moon , Sun } from "lucide-react";

function getTheme(){
    const data = localStorage.getItem('theme')
    console.log(data)
    if(data === 'dark'){
        document.body.classList.add('dark')
    }
    return data
}

function ToggleThemeButton() {
    // const [isLight, setIsLight] = useState("true");
    const [theme, setTheme] = useState(getTheme() || 'light');

    function toggleTheme() {
        if(theme === 'light'){
            setTheme('dark')
            console.log(theme , 'theme calue')
            localStorage.setItem('theme', 'dark')
            document.body.classList.remove('light')
            document.body.classList.add('dark')
        }else{
            setTheme('light')
            localStorage.setItem('theme', 'light')         
            document.body.classList.remove('dark')
            document.body.classList.add('light')
        }
    }   

    return(
        <>
            <BaseButton
                className="grid size-10 place-items-center rounded-lg text-ink transition !bg-transparent hover:bg-sunken"
                onClick={toggleTheme}
            >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </BaseButton>
        </>
    )
}

export default ToggleThemeButton;