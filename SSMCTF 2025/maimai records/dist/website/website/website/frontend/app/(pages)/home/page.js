import NavBar from '../../components/nav/page.js';

export default function homePage(){
    return(
        <div className = 'm-5 h-[calc(100vh-2.5rem)] flex flex-col items-center justify-center'>
            <div className = 'h-screen flex flex-col items-center justify-center'>
                <h1 className = 'text-4xl font-bold text-center fade-right'>Maimai Records</h1>
                <h2 className = 'text-center fade-up'>Showcase top Maimai scores—celebrate players&apos; <span className = 'text-blue-500'>proudest</span> moments.</h2>
            </div>
            <NavBar/>
        </div>
    )
}
